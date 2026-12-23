export function sliceShape(dimensions,axis){
 if(!Array.isArray(dimensions)||dimensions.length!==3||!dimensions.every(x=>Number.isInteger(x)&&x>0&&x<=160)||![0,1,2].includes(axis))throw Error('Invalid preview shape')
 const horizontal=axis===0?1:0,vertical=axis===2?1:2
 return {horizontal,vertical,w:dimensions[horizontal],h:dimensions[vertical],depth:dimensions[axis]}
}
export function sliceRGBA(data,dimensions,axis,index,brightness=0,contrast=1){
 const {horizontal,vertical,w,h,depth}=sliceShape(dimensions,axis)
 if(data.length!==dimensions.reduce((a,b)=>a*b,1)||!Number.isInteger(index)||index<0||index>=depth)throw Error('Invalid slice')
 const rgba=new Uint8ClampedArray(w*h*4),c=[0,0,0],strides=[1,dimensions[0],dimensions[0]*dimensions[1]]
 c[axis]=index
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  c[horizontal]=x;c[vertical]=h-1-y
  const v=data[c.reduce((a,n,i)=>a+n*strides[i],0)],gray=(v-128)*contrast+128+brightness,i=4*(y*w+x)
  rgba[i]=rgba[i+1]=rgba[i+2]=gray;rgba[i+3]=255
 }
 return {rgba,w,h}
}
