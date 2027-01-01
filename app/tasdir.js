// الملف النهائي: نفس الرسم إطارًا بإطار، مع ترميز المتصفح
import {draw} from './rasm.js';
export async function tasdir({p,M,W,H,imgs,audio,onp,sig}){const B=await import('./lib/mediabunny.min.mjs');if(!await B.canEncodeAudio('aac',{numberOfChannels:1,sampleRate:48000,bitrate:128e3}))try{const A=await import('./lib/mediabunny-aac-encoder.min.mjs');globalThis[Symbol.for('@mediabunny/aac-encoder:workerUrl')]=new URL('./lib/mediabunny-aac-encoder.worker.js',import.meta.url).href;A.registerAacEncoder()}catch(e){console.warn(e)}
 const fps=30,br=W*H>1.9e6?9e6:6.5e6;
 const vc=await B.getFirstEncodableVideoCodec(['avc','hevc','vp9','av1'],{width:W,height:H,bitrate:br});if(!vc)throw Error('codec');
 let ac=await B.getFirstEncodableAudioCodec(['aac','opus'],{numberOfChannels:1,sampleRate:48000,bitrate:128e3});if(!ac)throw Error('codec');
 const cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d',{alpha:false});
 const out=new B.Output({format:new B.Mp4OutputFormat({fastStart:'in-memory'}),target:new B.BufferTarget()}),vs=new B.CanvasSource(cv,{codec:vc,bitrate:br,keyFrameInterval:2}),as=new B.AudioBufferSource({codec:ac,bitrate:128e3});
 out.addVideoTrack(vs,{frameRate:fps});out.addAudioTrack(as);await out.start();
 try{const A=as.add(audio);const n=Math.round(M.D*fps);for(let i=0;i<n;i++){if(sig?.aborted)throw Error('stop');draw(x,1,W,H,p,M,i/fps,imgs);await vs.add(i/fps,1/fps);if(i%6==0){onp?.(i/n);await new Promise(r=>setTimeout(r))}}await A;await out.finalize()}catch(e){await out.cancel?.().catch(()=>{});throw e}
 return{blob:new Blob([out.target.buffer],{type:'video/mp4'}),vc,ac}}
