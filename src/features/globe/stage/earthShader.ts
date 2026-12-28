/**
 * The Earth, drawn pixel by pixel on the GPU (SkSL, Skia's shading language).
 *
 * Each pixel inside the disc is turned back into the point of the globe it shows (the same
 * orthographic view as the pins use), and that point's latitude and longitude look up two
 * NASA photographs: the Earth at Night, whose cities glow orange over dark blue land, and the
 * Blue Marble where the light, standing behind the globe, catches its edge. There a bright
 * blue atmosphere lines the rim and glows into space; the far edge fades into the dark.
 *
 * Uniforms, all in points unless said:
 * - `size`: both photographs' size in pixels (equirectangular, 180° W at the left);
 * - `centre`, `radius`: the disc; `halo`: how far the atmosphere glows past it;
 * - `view`: latitude and longitude at the centre of the view, in radians;
 * - `light`: where the light comes from, as a unit vector (x to 0°, z to the north pole).
 */
export const EARTH_SHADER = `
uniform shader day;
uniform shader night;
uniform float2 size;
uniform float2 centre;
uniform float radius;
uniform float halo;
uniform float2 view;
uniform float3 light;

const float PI = 3.14159265;
const float3 SEA_COLOUR = float3(0.047, 0.039, 0.251);
const float3 DEEP_SEA = float3(0.012, 0.075, 0.180);
const float3 OPEN_SEA = float3(0.035, 0.180, 0.360);
const float3 AIR = float3(0.42, 0.68, 1.0);
const float3 RIM = float3(0.72, 0.90, 1.0);
const float3 CITY = float3(1.0, 0.55, 0.16);
const float3 CITY_CORE = float3(1.0, 0.80, 0.42);
const float3 NIGHT_LAND = float3(0.045, 0.075, 0.135);
const float3 NIGHT_SEA = float3(0.008, 0.018, 0.042);

// How strongly a point of the night photograph is lit by lamps (rather than moonlit land).
float lampsAt(float2 uv) {
  float3 c = night.eval(uv).rgb;
  return clamp((c.r + c.g) * 0.5 - c.b * 0.85, 0.0, 1.0);
}

half4 main(float2 xy) {
  float2 q = (xy - centre) / radius;
  float r = length(q);
  float pixel = 1.0 / radius;

  float cosP = cos(view.x);
  float sinP = sin(view.x);
  float cosL = cos(view.y);
  float sinL = sin(view.y);
  float3 east = float3(-sinL, cosL, 0.0);
  float3 north = float3(-sinP * cosL, -sinP * sinL, cosP);
  float3 toViewer = float3(cosP * cosL, cosP * sinL, sinP);

  // The atmosphere past the rim: bright on the lit edge, gone on the dark one.
  float2 outward = r > 0.0001 ? q / r : float2(0.0, -1.0);
  float3 rimNormal = east * outward.x - north * outward.y;
  float rimLight = smoothstep(-0.25, 0.6, dot(rimNormal, light));
  float beyond = max(r - 1.0, 0.0) / max(halo / radius, pixel);
  float fade = 1.0 - smoothstep(0.6, 1.0, beyond);
  float haloAlpha = r > 1.0 ? (exp(-beyond * 14.0) * 0.55 + exp(-beyond * 3.5) * 0.4) * fade * rimLight : 0.0;
  float4 glow = float4(mix(AIR, RIM, exp(-beyond * 14.0)) * haloAlpha, haloAlpha);
  if (r > 1.0 + pixel) {
    return half4(glow);
  }

  // The point of the globe under this pixel.
  float depth = sqrt(max(0.0, 1.0 - r * r));
  float3 n = normalize(east * q.x - north * q.y + toViewer * depth);
  float latitude = asin(clamp(n.z, -1.0, 1.0));
  float longitude = atan(n.y, n.x);
  float2 uv = float2((longitude + PI) / (2.0 * PI), (PI * 0.5 - latitude) / PI) * size;
  float3 surface = day.eval(uv).rgb;

  // The photograph's flat sea becomes a deeper blue, lighter where it faces the viewer.
  float sea = 1.0 - smoothstep(0.05, 0.16, distance(surface, SEA_COLOUR));
  surface = mix(surface, mix(DEEP_SEA, OPEN_SEA, (depth)), (sea));

  // The sliver of day along the lit edge.
  float height = dot(n, light);
  float daylight = smoothstep(-0.05, 0.45, height);
  float3 colour = mix(surface, AIR * dot(surface, float3(0.5)), 0.6) * daylight * 0.8;

  // Night: land a shade lighter than the sea, and the cities' lights on it.
  // Around them the light spreads a little, so dense regions glow as one.
  float cities = smoothstep(0.02, 0.34, lampsAt(uv));
  float spread = (lampsAt(uv + float2(3.0, 0.0)) + lampsAt(uv - float2(3.0, 0.0)) +
    lampsAt(uv + float2(0.0, 3.0)) + lampsAt(uv - float2(0.0, 3.0)) +
    lampsAt(uv + float2(5.0, 5.0)) + lampsAt(uv - float2(5.0, 5.0))) / 6.0;
  float relief = 0.7 + 0.9 * dot(surface, float3(0.33));
  float3 nightColour = mix(NIGHT_LAND * relief, NIGHT_SEA, sea);
  nightColour += mix(CITY, CITY_CORE, cities) * pow(cities, 0.7) * 1.45;
  nightColour += CITY * smoothstep(0.0, 0.30, spread) * 0.55;
  colour += nightColour * (1.0 - daylight);

  // The air seen edge-on: a wide blue veil inside the lit rim and a white-hot line on it.
  float edge = 1.0 - depth;
  colour += AIR * pow(edge, 1.8) * 0.75 * rimLight;
  colour += RIM * pow(edge, 5.0) * 0.95 * rimLight;
  colour *= mix(0.55 + 0.45 * smoothstep(0.0, 0.5, depth), 1.0, rimLight);
  colour = clamp(colour, 0.0, 1.0);

  float inside = 1.0 - smoothstep(1.0 - pixel, 1.0 + pixel, r);
  return half4(float4(colour * inside, inside) + glow * (1.0 - inside));
}
`;
