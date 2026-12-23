// 3D pinhole camera and rasterizer. xyz in camera space, skin weights on neck and torso.
// Interpolate the projected mesh's UV coordinates for the high-res texture sampler.
#include <algorithm>
#include <cmath>
#include <vector>
using namespace std;
struct Point{float x,y;};
struct Vertex{float x,y,z,w,v,jaw;};
static inline float lerp(float a,float b,float t){return a+(b-a)*t;}
extern "C" void render(int nw, int nh, const Vertex* mesh, const float *expr, int ne, const float* weights,
                    const float* params, int w, int h, Point* uv) {
  vector<Point> screen(nw*nh);
  int active[32]; int na=0;
  for(int n=0;n<ne;++n)if(weights[n]>.0001f)active[na++]=n;
  const float *R=params;
  float hx=params[9],hy=params[10],hz=params[11],bx=params[12],by=params[13],jaw=params[14];
  float sx=params[15],sy=params[16],zoom=params[17],cs=cos(params[18]),sn=sin(params[18]);
  float fac=zoom*w/941.f;
  for(int i=0;i<nw*nh;i++){
    auto p=mesh[i];
    float dx=0,dy=0,dz=0;
    if(p.w>0.15f){
      for(int j=0;j<na;j++){
        int k=active[j]; auto e=expr+3*(k*nw*nh+i); float a=weights[k];
        dx+=a*e[0];dy+=a*e[1];dz+=a*e[2];
      }
    }
    // Vocal jaw rotates away from the camera, opening below the mouth.
    float z=p.z+dz+jaw*p.jaw*3.2f;
    float x=(p.x+dx-470.f)*(1.f+p.z/1170.f)-36;
    float y=(p.y+dy+jaw*p.jaw*15.f-836.f)*(1.f+p.z/1170.f)+112;
    float rz=z-135.f;
    float tx=R[0]*x+R[1]*y+R[2]*rz+hx;
    float ty=R[3]*x+R[4]*y+R[5]*rz+hy;
    float tz=R[6]*x+R[7]*y+R[8]*rz+hz+135.f;
    float L=1170.f/(1170.f+lerp(z,tz,p.w));
    float xx=(lerp(x,tx,p.w)+36+bx*p.v)*L+sx;
    float yy=(lerp(y,ty,p.w)-112+by*p.v)*L+sy;
    screen[i]={fac*(cs*xx-sn*yy)+w*.5f-.5f,fac*(sn*xx+cs*yy)+h*.5f-.5f};
  }
  auto tri=[&](Point a,Point b,Point c,float u,float v,float d){
    int y0=max(0,(int)ceilf(min(a.y,min(b.y,c.y))));
    int y1=min(h-1,(int)floorf(max(a.y,max(b.y,c.y))));
    int x0=max(0,(int)ceilf(min(a.x,min(b.x,c.x))));
    int x1=min(w-1,(int)floorf(max(a.x,max(b.x,c.x))));
    if(y0>y1||x0>x1)return;
    float i1=b.x-a.x,j1=b.y-a.y,i2=c.x-a.x,j2=c.y-a.y,det=i1*j2-j1*i2;
    if(det<.00001f)return;
    float id=1.f/det;
    for(int y=y0;y<=y1;y++){
      for(int x=x0;x<=x1;x++){
        float m=((x-a.x)*j2-(y-a.y)*i2)*id,n=((y-a.y)*i1-(x-a.x)*j1)*id;
        if(m>=-.0001f&&n>=-.0001f&&m+n<=1.0001f)uv[y*w+x]={u+d*m,v+d*n};
      }
    }
  };
  for(int y=0;y<nh-1;y++)for(int x=0;x<nw-1;x++){
    int i=y*nw+x;
    float u=mesh[i].x,v=mesh[i].y,d=mesh[i+1].x-u;
    tri(screen[i],screen[i+1],screen[i+nw],u,v,d);
    tri(screen[i+nw+1],screen[i+nw],screen[i+1],u+d,v+d,-d);
  }
}
