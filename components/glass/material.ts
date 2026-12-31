// Both the vertex positions and surface normals rotate in camera space. The
// lights have their own transform so reflections travel across the glass.
export const vertex = `#version 300 es
layout(location=0) in vec3 position;
layout(location=1) in vec3 normal;
uniform mat3 model;
uniform vec4 deformation; // size, height, twist, waist
// Interpolate on the covered part of thin triangles at multisampled edges.
centroid out vec3 surface;
centroid out vec3 direction;
void main() {
  float y = position.y;
  float angle = deformation.z * y;
  mat2 turn = mat2(cos(angle),sin(angle),-sin(angle),cos(angle));
  float phase = 4.2*y + .48;
  float radius = 1. + deformation.w*cos(phase);
  vec2 radial = turn*position.xz;
  vec2 point = radial*radius;
  surface = model*vec3(point.x, y*deformation.y, point.y)*deformation.x;

  // Inverse-transpose of the local deformation, including its derivative
  // along Y. A changing contour must also change the reflected light.
  vec2 slope = -4.2*deformation.w*sin(phase)*radial
             + deformation.z*vec2(-point.y,point.x);
  vec2 side = turn*normal.xz/radius;
  float up = (normal.y - dot(slope,side))/deformation.y;
  direction = model * vec3(side.x,up,side.y);
  gl_Position = vec4(surface.xy, -surface.z * .5, 1.);
}`;

export const fragment = `#version 300 es
precision highp float;
centroid in vec3 surface;
centroid in vec3 direction;
uniform mat3 lights;
uniform bool interior;
out vec4 pixel;

const vec3 violet = vec3(.5, .23, 1.);
const vec3 lilac = vec3(.74, .56, 1.);
const vec3 cool = vec3(.28, .68, 1.);

// Broaden highlights that are narrower than one pixel, reducing their
// peak in proportion so they don't sparkle as the surface moves.
float bell(float x) {
  float footprint = min(.26 * fwidth(x), 5.);
  float width2 = 1. + footprint*footprint;
  return sqrt(width2) / (width2 + x*x);
}

// Softboxes with a broad bloom and a sharper core. Their falloff along
// the second axis keeps reflections from forming rings around the object.
vec3 studio(vec3 ray, vec3 p) {
  vec3 d = lights * ray;
  float left = smoothstep(.18, .95, -d.x + d.y * .45);
  float right = smoothstep(.16, .94, d.x + d.y * .15);
  float a = d.y + .34*d.x - .32 + .11*p.x;
  float b = d.z - .27*d.y - .21 + .13*p.y;
  float c = d.z + .25*d.y + .51 - .08*p.x;
  float top = smoothstep(.28,.94,d.y);
  float floorLight = smoothstep(.18,.92,-d.y);
  vec3 light = (.25 * lilac * bell(a*5.) + vec3(3.2,3.,3.4) * bell(a*27.)
               + .55 * lilac * bell((a+.145)*65.)) * left;
  light += (vec3(.94,.24,.84)*bell(b*8.) + vec3(2.,1.42,2.)*bell(b*40.))*right;
  light += (.87*cool*bell(c*16.) + .74*lilac*bell((c-.1)*66.)) * left;
  light += top * (vec3(2.4,2.31,2.7)*bell((d.z-.23-.24*p.y)*22.) + .14*violet);
  light += floorLight * (violet * (.12+bell((d.z+.12)*11.)) + 1.4*cool*bell((d.z+.3)*40.));
  float key = max(0.,dot(d,normalize(vec3(-.66,.64,.38))));
  float fill = max(0.,dot(d,normalize(vec3(.9,.18,.37))));
  light += vec3(1.8,1.7,2.) * (pow(key,24.) + 3.*pow(key,192.));
  light += vec3(1.27,.73,1.6) * (pow(fill,44.) + 1.9*pow(fill,124.));
  return light;
}

void main() {
  vec3 n = normalize(direction);
  vec3 eye = normalize(vec3(-surface.xy, 4.8-surface.z));
  n = faceforward(n, -eye, n);
  float facing = clamp(dot(n,eye),0.,1.);
  float edge = 1.-facing;
  float fresnel = edge*edge*edge;
  vec3 ray = reflect(-eye,n);
  vec3 reflected = studio(ray,surface);

  // Transmitted highlights are attenuated before screen blending.
  if (interior) {
    vec3 glow = reflected * vec3(.23,.18,.51) + fresnel * lilac * .87;
    glow = glow/(1.+glow*.85);
    pixel = vec4(glow * .58, 1.);
    return;
  }

  vec3 through = refract(-eye,n,1./1.49);
  vec3 back = reflect(n,eye);
  vec3 bounce = reflect(through,back);
  vec3 transmitted = studio(bounce,-surface);
  vec3 color = vec3(.014,.006,.042) + violet * (.015+.19*edge);
  color += transmitted * vec3(.4,.23,.62) * (.2+.62*edge);
  color += reflected * (.35 + .88*edge);
  color += lilac * fresnel * (.55+edge*edge*1.2);
  // Split the narrow caustic at the critical angle into its spectral edges.
  vec3 arc = 56. * (vec3(.311,.324,.338) - facing);
  color += vec3(.27,.19,.48) * vec3(bell(arc.r), bell(arc.g), bell(arc.b));
  color += violet * .12 * bell((facing-.32)*8.);
  float caustic = (lights * through).x + .56 * surface.y - .28 * surface.x;
  color += vec3(.55,.22,1.) * bell((caustic-.2)*12.) * (.22+edge);
  color += vec3(.28,.88,1.65)*bell((caustic+.19)*22.)*edge;
  color += vec3(1.,.27,.83)*bell((caustic+.55)*18.)*edge;
  color = 1.-exp(-color * vec3(1.52,1.32,1.68));
  color *= smoothstep(vec3(-.27),vec3(.47),color);
  pixel = vec4(color,1.);
}`;
