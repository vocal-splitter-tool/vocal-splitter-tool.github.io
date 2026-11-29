var Kr=(e=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(e,{get:(t,r)=>(typeof require<"u"?require:t)[r]}):e)(function(e){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')});var zs=Object.defineProperty,x2=Object.getOwnPropertyDescriptor,S2=Object.getOwnPropertyNames,k2=Object.prototype.hasOwnProperty,T2=(e=>typeof Kr<"u"?Kr:typeof Proxy<"u"?new Proxy(e,{get:(t,r)=>(typeof Kr<"u"?Kr:t)[r]}):e)(function(e){if(typeof Kr<"u")return Kr.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')}),Se=(e,t)=>()=>(e&&(t=e(e=0)),t),Sa=(e,t)=>{for(var r in t)zs(e,r,{get:t[r],enumerable:!0})},E2=(e,t,r,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let n of S2(t))!k2.call(e,n)&&n!==r&&zs(e,n,{get:()=>t[n],enumerable:!(a=x2(t,n))||a.enumerable});return e},tn=e=>E2(zs({},"__esModule",{value:!0}),e),Va,Dr,wa,du,Hd,Ud=Se(()=>{"use strict";Va=new Map,Dr=[],wa=(e,t,r)=>{if(t&&typeof t.init=="function"&&typeof t.createInferenceSessionHandler=="function"){let a=Va.get(e);if(a===void 0)Va.set(e,{backend:t,priority:r});else{if(a.priority>r)return;if(a.priority===r&&a.backend!==t)throw new Error(`cannot register backend "${e}" using priority ${r}`)}if(r>=0){let n=Dr.indexOf(e);n!==-1&&Dr.splice(n,1);for(let i=0;i<Dr.length;i++)if(Va.get(Dr[i]).priority<=r){Dr.splice(i,0,e);return}Dr.push(e)}return}throw new TypeError("not a valid backend")},du=async e=>{let t=Va.get(e);if(!t)return"backend not found.";if(t.initialized)return t.backend;if(t.aborted)return t.error;{let r=!!t.initPromise;try{return r||(t.initPromise=t.backend.init(e)),await t.initPromise,t.initialized=!0,t.backend}catch(a){return r||(t.error=`${a}`,t.aborted=!0),t.error}finally{delete t.initPromise}}},Hd=async e=>{let t=e.executionProviders||[],r=t.map(l=>typeof l=="string"?l:l.name),a=r.length===0?Dr:r,n,i=[],s=new Set;for(let l of a){let c=await du(l);typeof c=="string"?i.push({name:l,err:c}):(n||(n=c),n===c&&s.add(l))}if(!n)throw new Error(`no available backend found. ERR: ${i.map(l=>`[${l.name}] ${l.err}`).join(", ")}`);for(let{name:l,err:c}of i)r.includes(l)&&console.warn(`removing requested execution provider "${l}" from session options because it is not available: ${c}`);let o=t.filter(l=>s.has(typeof l=="string"?l:l.name));return[n,new Proxy(e,{get:(l,c)=>c==="executionProviders"?o:Reflect.get(l,c)})]}}),I2=Se(()=>{"use strict";Ud()}),Wd,A2=Se(()=>{"use strict";Wd="1.22.0"}),bi,ir,Gd=Se(()=>{"use strict";A2(),bi="warning",ir={wasm:{},webgl:{},webgpu:{},versions:{common:Wd},set logLevel(e){if(e!==void 0){if(typeof e!="string"||["verbose","info","warning","error","fatal"].indexOf(e)===-1)throw new Error(`Unsupported logging level: ${e}`);bi=e}},get logLevel(){return bi}},Object.defineProperty(ir,"logLevel",{enumerable:!0})}),yt,B2=Se(()=>{"use strict";Gd(),yt=ir}),Fd,jd,R2=Se(()=>{"use strict";Fd=(e,t)=>{let r=typeof document<"u"?document.createElement("canvas"):new OffscreenCanvas(1,1);r.width=e.dims[3],r.height=e.dims[2];let a=r.getContext("2d");if(a!=null){let n,i;t?.tensorLayout!==void 0&&t.tensorLayout==="NHWC"?(n=e.dims[2],i=e.dims[3]):(n=e.dims[3],i=e.dims[2]);let s=t?.format!==void 0?t.format:"RGB",o=t?.norm,l,c;o===void 0||o.mean===void 0?l=[255,255,255,255]:typeof o.mean=="number"?l=[o.mean,o.mean,o.mean,o.mean]:(l=[o.mean[0],o.mean[1],o.mean[2],0],o.mean[3]!==void 0&&(l[3]=o.mean[3])),o===void 0||o.bias===void 0?c=[0,0,0,0]:typeof o.bias=="number"?c=[o.bias,o.bias,o.bias,o.bias]:(c=[o.bias[0],o.bias[1],o.bias[2],0],o.bias[3]!==void 0&&(c[3]=o.bias[3]));let f=i*n,p=0,_=f,S=f*2,y=-1;s==="RGBA"?(p=0,_=f,S=f*2,y=f*3):s==="RGB"?(p=0,_=f,S=f*2):s==="RBG"&&(p=0,S=f,_=f*2);for(let I=0;I<i;I++)for(let M=0;M<n;M++){let g=(e.data[p++]-c[0])*l[0],h=(e.data[_++]-c[1])*l[1],b=(e.data[S++]-c[2])*l[2],w=y===-1?255:(e.data[y++]-c[3])*l[3];a.fillStyle="rgba("+g+","+h+","+b+","+w+")",a.fillRect(M,I,1,1)}if("toDataURL"in r)return r.toDataURL();throw new Error("toDataURL is not supported")}else throw new Error("Can not access image data")},jd=(e,t)=>{let r=typeof document<"u"?document.createElement("canvas").getContext("2d"):new OffscreenCanvas(1,1).getContext("2d"),a;if(r!=null){let n,i,s;t?.tensorLayout!==void 0&&t.tensorLayout==="NHWC"?(n=e.dims[2],i=e.dims[1],s=e.dims[3]):(n=e.dims[3],i=e.dims[2],s=e.dims[1]);let o=t!==void 0&&t.format!==void 0?t.format:"RGB",l=t?.norm,c,f;l===void 0||l.mean===void 0?c=[255,255,255,255]:typeof l.mean=="number"?c=[l.mean,l.mean,l.mean,l.mean]:(c=[l.mean[0],l.mean[1],l.mean[2],255],l.mean[3]!==void 0&&(c[3]=l.mean[3])),l===void 0||l.bias===void 0?f=[0,0,0,0]:typeof l.bias=="number"?f=[l.bias,l.bias,l.bias,l.bias]:(f=[l.bias[0],l.bias[1],l.bias[2],0],l.bias[3]!==void 0&&(f[3]=l.bias[3]));let p=i*n;if(t!==void 0&&(t.format!==void 0&&s===4&&t.format!=="RGBA"||s===3&&t.format!=="RGB"&&t.format!=="BGR"))throw new Error("Tensor format doesn't match input tensor dims");let _=4,S=0,y=1,I=2,M=3,g=0,h=p,b=p*2,w=-1;o==="RGBA"?(g=0,h=p,b=p*2,w=p*3):o==="RGB"?(g=0,h=p,b=p*2):o==="RBG"&&(g=0,b=p,h=p*2),a=r.createImageData(n,i);for(let d=0;d<i*n;S+=_,y+=_,I+=_,M+=_,d++)a.data[S]=(e.data[g++]-f[0])*c[0],a.data[y]=(e.data[h++]-f[1])*c[1],a.data[I]=(e.data[b++]-f[2])*c[2],a.data[M]=w===-1?255:(e.data[w++]-f[3])*c[3]}else throw new Error("Can not access image data");return a}}),xn,Xd,Kd,Yd,Zd,Qd,M2=Se(()=>{"use strict";Os(),xn=(e,t)=>{if(e===void 0)throw new Error("Image buffer must be defined");if(t.height===void 0||t.width===void 0)throw new Error("Image height and width must be defined");if(t.tensorLayout==="NHWC")throw new Error("NHWC Tensor layout is not supported yet");let{height:r,width:a}=t,n=t.norm??{mean:255,bias:0},i,s;typeof n.mean=="number"?i=[n.mean,n.mean,n.mean,n.mean]:i=[n.mean[0],n.mean[1],n.mean[2],n.mean[3]??255],typeof n.bias=="number"?s=[n.bias,n.bias,n.bias,n.bias]:s=[n.bias[0],n.bias[1],n.bias[2],n.bias[3]??0];let o=t.format!==void 0?t.format:"RGBA",l=t.tensorFormat!==void 0&&t.tensorFormat!==void 0?t.tensorFormat:"RGB",c=r*a,f=l==="RGBA"?new Float32Array(c*4):new Float32Array(c*3),p=4,_=0,S=1,y=2,I=3,M=0,g=c,h=c*2,b=-1;o==="RGB"&&(p=3,_=0,S=1,y=2,I=-1),l==="RGBA"?b=c*3:l==="RBG"?(M=0,h=c,g=c*2):l==="BGR"&&(h=0,g=c,M=c*2);for(let w=0;w<c;w++,_+=p,y+=p,S+=p,I+=p)f[M++]=(e[_]+s[0])/i[0],f[g++]=(e[S]+s[1])/i[1],f[h++]=(e[y]+s[2])/i[2],b!==-1&&I!==-1&&(f[b++]=(e[I]+s[3])/i[3]);return l==="RGBA"?new tr("float32",f,[1,4,r,a]):new tr("float32",f,[1,3,r,a])},Xd=async(e,t)=>{let r=typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement,a=typeof ImageData<"u"&&e instanceof ImageData,n=typeof ImageBitmap<"u"&&e instanceof ImageBitmap,i=typeof e=="string",s,o=t??{},l=()=>{if(typeof document<"u")return document.createElement("canvas");if(typeof OffscreenCanvas<"u")return new OffscreenCanvas(1,1);throw new Error("Canvas is not supported")},c=f=>typeof HTMLCanvasElement<"u"&&f instanceof HTMLCanvasElement||f instanceof OffscreenCanvas?f.getContext("2d"):null;if(r){let f=l();f.width=e.width,f.height=e.height;let p=c(f);if(p!=null){let _=e.height,S=e.width;if(t!==void 0&&t.resizedHeight!==void 0&&t.resizedWidth!==void 0&&(_=t.resizedHeight,S=t.resizedWidth),t!==void 0){if(o=t,t.tensorFormat!==void 0)throw new Error("Image input config format must be RGBA for HTMLImageElement");o.tensorFormat="RGBA",o.height=_,o.width=S}else o.tensorFormat="RGBA",o.height=_,o.width=S;p.drawImage(e,0,0),s=p.getImageData(0,0,S,_).data}else throw new Error("Can not access image data")}else if(a){let f,p;if(t!==void 0&&t.resizedWidth!==void 0&&t.resizedHeight!==void 0?(f=t.resizedHeight,p=t.resizedWidth):(f=e.height,p=e.width),t!==void 0&&(o=t),o.format="RGBA",o.height=f,o.width=p,t!==void 0){let _=l();_.width=p,_.height=f;let S=c(_);if(S!=null)S.putImageData(e,0,0),s=S.getImageData(0,0,p,f).data;else throw new Error("Can not access image data")}else s=e.data}else if(n){if(t===void 0)throw new Error("Please provide image config with format for Imagebitmap");let f=l();f.width=e.width,f.height=e.height;let p=c(f);if(p!=null){let _=e.height,S=e.width;return p.drawImage(e,0,0,S,_),s=p.getImageData(0,0,S,_).data,o.height=_,o.width=S,xn(s,o)}else throw new Error("Can not access image data")}else{if(i)return new Promise((f,p)=>{let _=l(),S=c(_);if(!e||!S)return p();let y=new Image;y.crossOrigin="Anonymous",y.src=e,y.onload=()=>{_.width=y.width,_.height=y.height,S.drawImage(y,0,0,_.width,_.height);let I=S.getImageData(0,0,_.width,_.height);o.height=_.height,o.width=_.width,f(xn(I.data,o))}});throw new Error("Input data provided is not supported - aborted tensor creation")}if(s!==void 0)return xn(s,o);throw new Error("Input data provided is not supported - aborted tensor creation")},Kd=(e,t)=>{let{width:r,height:a,download:n,dispose:i}=t,s=[1,a,r,4];return new tr({location:"texture",type:"float32",texture:e,dims:s,download:n,dispose:i})},Yd=(e,t)=>{let{dataType:r,dims:a,download:n,dispose:i}=t;return new tr({location:"gpu-buffer",type:r??"float32",gpuBuffer:e,dims:a,download:n,dispose:i})},Zd=(e,t)=>{let{dataType:r,dims:a,download:n,dispose:i}=t;return new tr({location:"ml-tensor",type:r??"float32",mlTensor:e,dims:a,download:n,dispose:i})},Qd=(e,t,r)=>new tr({location:"cpu-pinned",type:e,data:t,dims:r??[t.length]})}),ea,Ya,yi,Jd,C2=Se(()=>{"use strict";ea=new Map([["float32",Float32Array],["uint8",Uint8Array],["int8",Int8Array],["uint16",Uint16Array],["int16",Int16Array],["int32",Int32Array],["bool",Uint8Array],["float64",Float64Array],["uint32",Uint32Array],["int4",Uint8Array],["uint4",Uint8Array]]),Ya=new Map([[Float32Array,"float32"],[Uint8Array,"uint8"],[Int8Array,"int8"],[Uint16Array,"uint16"],[Int16Array,"int16"],[Int32Array,"int32"],[Float64Array,"float64"],[Uint32Array,"uint32"]]),yi=!1,Jd=()=>{if(!yi){yi=!0;let e=typeof BigInt64Array<"u"&&BigInt64Array.from,t=typeof BigUint64Array<"u"&&BigUint64Array.from,r=globalThis.Float16Array,a=typeof r<"u"&&r.from;e&&(ea.set("int64",BigInt64Array),Ya.set(BigInt64Array,"int64")),t&&(ea.set("uint64",BigUint64Array),Ya.set(BigUint64Array,"uint64")),a?(ea.set("float16",r),Ya.set(r,"float16")):ea.set("float16",Uint16Array)}}}),ep,tp,z2=Se(()=>{"use strict";Os(),ep=e=>{let t=1;for(let r=0;r<e.length;r++){let a=e[r];if(typeof a!="number"||!Number.isSafeInteger(a))throw new TypeError(`dims[${r}] must be an integer, got: ${a}`);if(a<0)throw new RangeError(`dims[${r}] must be a non-negative integer, got: ${a}`);t*=a}return t},tp=(e,t)=>{switch(e.location){case"cpu":return new tr(e.type,e.data,t);case"cpu-pinned":return new tr({location:"cpu-pinned",data:e.data,type:e.type,dims:t});case"texture":return new tr({location:"texture",texture:e.texture,type:e.type,dims:t});case"gpu-buffer":return new tr({location:"gpu-buffer",gpuBuffer:e.gpuBuffer,type:e.type,dims:t});case"ml-tensor":return new tr({location:"ml-tensor",mlTensor:e.mlTensor,type:e.type,dims:t});default:throw new Error(`tensorReshape: tensor location ${e.location} is not supported`)}}}),tr,Os=Se(()=>{"use strict";R2(),M2(),C2(),z2(),tr=class{constructor(e,t,r){Jd();let a,n;if(typeof e=="object"&&"location"in e)switch(this.dataLocation=e.location,a=e.type,n=e.dims,e.location){case"cpu-pinned":{let s=ea.get(a);if(!s)throw new TypeError(`unsupported type "${a}" to create tensor from pinned buffer`);if(!(e.data instanceof s))throw new TypeError(`buffer should be of type ${s.name}`);this.cpuData=e.data;break}case"texture":{if(a!=="float32")throw new TypeError(`unsupported type "${a}" to create tensor from texture`);this.gpuTextureData=e.texture,this.downloader=e.download,this.disposer=e.dispose;break}case"gpu-buffer":{if(a!=="float32"&&a!=="float16"&&a!=="int32"&&a!=="int64"&&a!=="uint32"&&a!=="uint8"&&a!=="bool"&&a!=="uint4"&&a!=="int4")throw new TypeError(`unsupported type "${a}" to create tensor from gpu buffer`);this.gpuBufferData=e.gpuBuffer,this.downloader=e.download,this.disposer=e.dispose;break}case"ml-tensor":{if(a!=="float32"&&a!=="float16"&&a!=="int32"&&a!=="int64"&&a!=="uint32"&&a!=="uint64"&&a!=="int8"&&a!=="uint8"&&a!=="bool"&&a!=="uint4"&&a!=="int4")throw new TypeError(`unsupported type "${a}" to create tensor from MLTensor`);this.mlTensorData=e.mlTensor,this.downloader=e.download,this.disposer=e.dispose;break}default:throw new Error(`Tensor constructor: unsupported location '${this.dataLocation}'`)}else{let s,o;if(typeof e=="string")if(a=e,o=r,e==="string"){if(!Array.isArray(t))throw new TypeError("A string tensor's data must be a string array.");s=t}else{let l=ea.get(e);if(l===void 0)throw new TypeError(`Unsupported tensor type: ${e}.`);if(Array.isArray(t)){if(e==="float16"&&l===Uint16Array||e==="uint4"||e==="int4")throw new TypeError(`Creating a ${e} tensor from number array is not supported. Please use ${l.name} as data.`);e==="uint64"||e==="int64"?s=l.from(t,BigInt):s=l.from(t)}else if(t instanceof l)s=t;else if(t instanceof Uint8ClampedArray)if(e==="uint8")s=Uint8Array.from(t);else throw new TypeError("A Uint8ClampedArray tensor's data must be type of uint8");else if(e==="float16"&&t instanceof Uint16Array&&l!==Uint16Array)s=new globalThis.Float16Array(t.buffer,t.byteOffset,t.length);else throw new TypeError(`A ${a} tensor's data must be type of ${l}`)}else if(o=t,Array.isArray(e)){if(e.length===0)throw new TypeError("Tensor type cannot be inferred from an empty array.");let l=typeof e[0];if(l==="string")a="string",s=e;else if(l==="boolean")a="bool",s=Uint8Array.from(e);else throw new TypeError(`Invalid element type of data array: ${l}.`)}else if(e instanceof Uint8ClampedArray)a="uint8",s=Uint8Array.from(e);else{let l=Ya.get(e.constructor);if(l===void 0)throw new TypeError(`Unsupported type for tensor data: ${e.constructor}.`);a=l,s=e}if(o===void 0)o=[s.length];else if(!Array.isArray(o))throw new TypeError("A tensor's dims must be a number array");n=o,this.cpuData=s,this.dataLocation="cpu"}let i=ep(n);if(this.cpuData&&i!==this.cpuData.length&&!((a==="uint4"||a==="int4")&&Math.ceil(i/2)===this.cpuData.length))throw new Error(`Tensor's size(${i}) does not match data length(${this.cpuData.length}).`);this.type=a,this.dims=n,this.size=i}static async fromImage(e,t){return Xd(e,t)}static fromTexture(e,t){return Kd(e,t)}static fromGpuBuffer(e,t){return Yd(e,t)}static fromMLTensor(e,t){return Zd(e,t)}static fromPinnedBuffer(e,t,r){return Qd(e,t,r)}toDataURL(e){return Fd(this,e)}toImageData(e){return jd(this,e)}get data(){if(this.ensureValid(),!this.cpuData)throw new Error("The data is not on CPU. Use `getData()` to download GPU data to CPU, or use `texture` or `gpuBuffer` property to access the GPU data directly.");return this.cpuData}get location(){return this.dataLocation}get texture(){if(this.ensureValid(),!this.gpuTextureData)throw new Error("The data is not stored as a WebGL texture.");return this.gpuTextureData}get gpuBuffer(){if(this.ensureValid(),!this.gpuBufferData)throw new Error("The data is not stored as a WebGPU buffer.");return this.gpuBufferData}get mlTensor(){if(this.ensureValid(),!this.mlTensorData)throw new Error("The data is not stored as a WebNN MLTensor.");return this.mlTensorData}async getData(e){switch(this.ensureValid(),this.dataLocation){case"cpu":case"cpu-pinned":return this.data;case"texture":case"gpu-buffer":case"ml-tensor":{if(!this.downloader)throw new Error("The current tensor is not created with a specified data downloader.");if(this.isDownloading)throw new Error("The current tensor is being downloaded.");try{this.isDownloading=!0;let t=await this.downloader();return this.downloader=void 0,this.dataLocation="cpu",this.cpuData=t,e&&this.disposer&&(this.disposer(),this.disposer=void 0),t}finally{this.isDownloading=!1}}default:throw new Error(`cannot get data from location: ${this.dataLocation}`)}}dispose(){if(this.isDownloading)throw new Error("The current tensor is being downloaded.");this.disposer&&(this.disposer(),this.disposer=void 0),this.cpuData=void 0,this.gpuTextureData=void 0,this.gpuBufferData=void 0,this.mlTensorData=void 0,this.downloader=void 0,this.isDownloading=void 0,this.dataLocation="none"}ensureValid(){if(this.dataLocation==="none")throw new Error("The tensor is disposed.")}reshape(e){if(this.ensureValid(),this.downloader||this.disposer)throw new Error("Cannot reshape a tensor that owns GPU resource.");return tp(this,e)}}}),sr,rp=Se(()=>{"use strict";Os(),sr=tr}),Pn,wi,Sr,mr,ap=Se(()=>{"use strict";Gd(),Pn=(e,t)=>{(typeof ir.trace>"u"?!ir.wasm.trace:!ir.trace)||console.timeStamp(`${e}::ORT::${t}`)},wi=(e,t)=>{let r=new Error().stack?.split(/\r\n|\r|\n/g)||[],a=!1;for(let n=0;n<r.length;n++){if(a&&!r[n].includes("TRACE_FUNC")){let i=`FUNC_${e}::${r[n].trim().split(" ")[1]}`;t&&(i+=`::${t}`),Pn("CPU",i);return}r[n].includes("TRACE_FUNC")&&(a=!0)}},Sr=e=>{(typeof ir.trace>"u"?!ir.wasm.trace:!ir.trace)||wi("BEGIN",e)},mr=e=>{(typeof ir.trace>"u"?!ir.wasm.trace:!ir.trace)||wi("END",e)}}),np,O2=Se(()=>{"use strict";Ud(),rp(),ap(),np=class ip{constructor(t){this.handler=t}async run(t,r,a){Sr();let n={},i={};if(typeof t!="object"||t===null||t instanceof sr||Array.isArray(t))throw new TypeError("'feeds' must be an object that use input names as keys and OnnxValue as corresponding values.");let s=!0;if(typeof r=="object"){if(r===null)throw new TypeError("Unexpected argument[1]: cannot be null.");if(r instanceof sr)throw new TypeError("'fetches' cannot be a Tensor");if(Array.isArray(r)){if(r.length===0)throw new TypeError("'fetches' cannot be an empty array.");s=!1;for(let c of r){if(typeof c!="string")throw new TypeError("'fetches' must be a string array or an object.");if(this.outputNames.indexOf(c)===-1)throw new RangeError(`'fetches' contains invalid output name: ${c}.`);n[c]=null}if(typeof a=="object"&&a!==null)i=a;else if(typeof a<"u")throw new TypeError("'options' must be an object.")}else{let c=!1,f=Object.getOwnPropertyNames(r);for(let p of this.outputNames)if(f.indexOf(p)!==-1){let _=r[p];(_===null||_ instanceof sr)&&(c=!0,s=!1,n[p]=_)}if(c){if(typeof a=="object"&&a!==null)i=a;else if(typeof a<"u")throw new TypeError("'options' must be an object.")}else i=r}}else if(typeof r<"u")throw new TypeError("Unexpected argument[1]: must be 'fetches' or 'options'.");for(let c of this.inputNames)if(typeof t[c]>"u")throw new Error(`input '${c}' is missing in 'feeds'.`);if(s)for(let c of this.outputNames)n[c]=null;let o=await this.handler.run(t,n,i),l={};for(let c in o)if(Object.hasOwnProperty.call(o,c)){let f=o[c];f instanceof sr?l[c]=f:l[c]=new sr(f.type,f.data,f.dims)}return mr(),l}async release(){return this.handler.dispose()}static async create(t,r,a,n){Sr();let i,s={};if(typeof t=="string"){if(i=t,typeof r=="object"&&r!==null)s=r;else if(typeof r<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof Uint8Array){if(i=t,typeof r=="object"&&r!==null)s=r;else if(typeof r<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&t instanceof SharedArrayBuffer){let f=t,p=0,_=t.byteLength;if(typeof r=="object"&&r!==null)s=r;else if(typeof r=="number"){if(p=r,!Number.isSafeInteger(p))throw new RangeError("'byteOffset' must be an integer.");if(p<0||p>=f.byteLength)throw new RangeError(`'byteOffset' is out of range [0, ${f.byteLength}).`);if(_=t.byteLength-p,typeof a=="number"){if(_=a,!Number.isSafeInteger(_))throw new RangeError("'byteLength' must be an integer.");if(_<=0||p+_>f.byteLength)throw new RangeError(`'byteLength' is out of range (0, ${f.byteLength-p}].`);if(typeof n=="object"&&n!==null)s=n;else if(typeof n<"u")throw new TypeError("'options' must be an object.")}else if(typeof a<"u")throw new TypeError("'byteLength' must be a number.")}else if(typeof r<"u")throw new TypeError("'options' must be an object.");i=new Uint8Array(f,p,_)}else throw new TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");let[o,l]=await Hd(s),c=await o.createInferenceSessionHandler(i,l);return mr(),new ip(c)}startProfiling(){this.handler.startProfiling()}endProfiling(){this.handler.endProfiling()}get inputNames(){return this.handler.inputNames}get outputNames(){return this.handler.outputNames}get inputMetadata(){return this.handler.inputMetadata}get outputMetadata(){return this.handler.outputMetadata}}}),Fn,N2=Se(()=>{"use strict";O2(),Fn=np}),D2=Se(()=>{"use strict"}),P2=Se(()=>{"use strict"}),V2=Se(()=>{"use strict"}),L2=Se(()=>{"use strict"}),q2={};Sa(q2,{InferenceSession:()=>Fn,TRACE:()=>Pn,TRACE_FUNC_BEGIN:()=>Sr,TRACE_FUNC_END:()=>mr,Tensor:()=>sr,env:()=>yt,registerBackend:()=>wa});var gr=Se(()=>{"use strict";I2(),B2(),N2(),rp(),D2(),P2(),ap(),V2(),L2()}),Ns=Se(()=>{"use strict"}),sp={};Sa(sp,{default:()=>op});var vi,$i,op,H2=Se(()=>{"use strict";c0(),sa(),Ds(),vi="ort-wasm-proxy-worker",$i=globalThis.self?.name===vi,$i&&(self.onmessage=e=>{let{type:t,in:r}=e.data;try{switch(t){case"init-wasm":Ps(r.wasm).then(()=>{to(r).then(()=>{postMessage({type:t})},a=>{postMessage({type:t,err:a})})},a=>{postMessage({type:t,err:a})});break;case"init-ep":{let{epName:a,env:n}=r;ro(n,a).then(()=>{postMessage({type:t})},i=>{postMessage({type:t,err:i})});break}case"copy-from":{let{buffer:a}=r,n=Gn(a);postMessage({type:t,out:n});break}case"create":{let{model:a,options:n}=r;ao(a,n).then(i=>{postMessage({type:t,out:i})},i=>{postMessage({type:t,err:i})});break}case"release":no(r),postMessage({type:t});break;case"run":{let{sessionId:a,inputIndices:n,inputs:i,outputIndices:s,options:o}=r;io(a,n,i,s,new Array(s.length).fill(null),o).then(l=>{l.some(c=>c[3]!=="cpu")?postMessage({type:t,err:"Proxy does not support non-cpu tensor location."}):postMessage({type:t,out:l},oo([...i,...l]))},l=>{postMessage({type:t,err:l})});break}case"end-profiling":so(r),postMessage({type:t});break;default:}}catch(a){postMessage({type:t,err:a})}}),op=$i?null:e=>new Worker(e??er,{type:"module",name:vi})}),up={};Sa(up,{default:()=>lp});var xi,Si,lp,pu,U2=Se(()=>{"use strict";Si=(xi=import.meta.url,async function(e={}){var t,r,a=e,n=new Promise((u,m)=>{t=u,r=m}),i=typeof window=="object",s=typeof WorkerGlobalScope<"u",o=s&&self.name?.startsWith("em-pthread");a.mountExternalData=(u,m)=>{u.startsWith("./")&&(u=u.substring(2)),(a.Fb||(a.Fb=new Map)).set(u,m)},a.unmountExternalData=()=>{delete a.Fb};var l=globalThis.SharedArrayBuffer??new WebAssembly.Memory({initial:0,maximum:0,qc:!0}).buffer.constructor;let c=u=>async(...m)=>{try{if(a.Gb)throw Error("Session already started");let A=a.Gb={ec:m[0],errors:[]},C=await u(...m);if(a.Gb!==A)throw Error("Session mismatch");a.Kb?.flush();let H=A.errors;if(0<H.length){let re=await Promise.all(H);if(re=re.filter(ge=>ge),0<re.length)throw Error(re.join(`
`))}return C}finally{a.Gb=null}};a.jsepInit=(u,m)=>{if(u==="webgpu"){[a.Kb,a.Vb,a.Zb,a.Lb,a.Yb,a.kb,a.$b,a.bc,a.Wb,a.Xb,a.ac]=m;let A=a.Kb;a.jsepRegisterBuffer=(C,H,re,ge)=>A.registerBuffer(C,H,re,ge),a.jsepGetBuffer=C=>A.getBuffer(C),a.jsepCreateDownloader=(C,H,re)=>A.createDownloader(C,H,re),a.jsepOnCreateSession=C=>{A.onCreateSession(C)},a.jsepOnReleaseSession=C=>{A.onReleaseSession(C)},a.jsepOnRunStart=C=>A.onRunStart(C),a.cc=(C,H)=>{A.upload(C,H)}}else if(u==="webnn"){let A=m[0];[a.oc,a.Ob,a.webnnEnsureTensor,a.Pb,a.webnnDownloadTensor]=m.slice(1),a.webnnReleaseTensorId=a.Ob,a.webnnUploadTensor=a.Pb,a.webnnOnRunStart=C=>A.onRunStart(C),a.webnnOnRunEnd=A.onRunEnd.bind(A),a.webnnRegisterMLContext=(C,H)=>{A.registerMLContext(C,H)},a.webnnOnReleaseSession=C=>{A.onReleaseSession(C)},a.webnnCreateMLTensorDownloader=(C,H)=>A.createMLTensorDownloader(C,H),a.webnnRegisterMLTensor=(C,H,re,ge)=>A.registerMLTensor(C,H,re,ge),a.webnnCreateMLContext=C=>A.createMLContext(C),a.webnnRegisterMLConstant=(C,H,re,ge,xe,Me)=>A.registerMLConstant(C,H,re,ge,xe,a.Fb,Me),a.webnnRegisterGraphInput=A.registerGraphInput.bind(A),a.webnnIsGraphInput=A.isGraphInput.bind(A),a.webnnRegisterGraphOutput=A.registerGraphOutput.bind(A),a.webnnIsGraphOutput=A.isGraphOutput.bind(A),a.webnnCreateTemporaryTensor=A.createTemporaryTensor.bind(A),a.webnnIsGraphInputOutputTypeSupported=A.isGraphInputOutputTypeSupported.bind(A)}};let f=()=>{let u=(m,A,C)=>(...H)=>{let re=vr,ge=A?.();H=m(...H);let xe=A?.();return ge!==xe&&(m=xe,C(ge),A=C=null),vr!=re?new Promise((Me,Ge)=>{di={resolve:Me,reject:Ge}}):H};(()=>{for(let m of["_OrtAppendExecutionProvider","_OrtCreateSession","_OrtRun","_OrtRunWithBinding","_OrtBindInput"])a[m]=u(a[m],()=>a[m],A=>a[m]=A)})(),c!==void 0&&(a._OrtRun=c(a._OrtRun),a._OrtRunWithBinding=c(a._OrtRunWithBinding)),f=void 0};a.asyncInit=()=>{f?.()};var p,_,S=Object.assign({},a),y=(u,m)=>{throw m},I="";(i||s)&&(s?I=self.location.href:typeof document<"u"&&document.currentScript&&(I=document.currentScript.src),xi&&(I=xi),I=I.startsWith("blob:")?"":I.slice(0,I.replace(/[?#].*/,"").lastIndexOf("/")+1),s&&(_=u=>{var m=new XMLHttpRequest;return m.open("GET",u,!1),m.responseType="arraybuffer",m.send(null),new Uint8Array(m.response)}),p=async u=>{if(J(u))return new Promise((A,C)=>{var H=new XMLHttpRequest;H.open("GET",u,!0),H.responseType="arraybuffer",H.onload=()=>{H.status==200||H.status==0&&H.response?A(H.response):C(H.status)},H.onerror=C,H.send(null)});var m=await fetch(u,{credentials:"same-origin"});if(m.ok)return m.arrayBuffer();throw Error(m.status+" : "+m.url)});var M=console.log.bind(console),g=console.error.bind(console),h=M,b=g;Object.assign(a,S),S=null;var w,d,$,R,N,U,q,W,se,V,v,L,G,X=a.wasmBinary,K=!1,J=u=>u.startsWith("file://");function F(){return w.buffer!=R.buffer&&ye(),R}function E(){return w.buffer!=R.buffer&&ye(),N}function x(){return w.buffer!=R.buffer&&ye(),U}function T(){return w.buffer!=R.buffer&&ye(),q}function k(){return w.buffer!=R.buffer&&ye(),W}function z(){return w.buffer!=R.buffer&&ye(),se}function te(){return w.buffer!=R.buffer&&ye(),V}function le(){return w.buffer!=R.buffer&&ye(),G}if(o){let u=function(m){try{var A=m.data,C=A.Cb;if(C==="load"){let H=[];self.onmessage=re=>H.push(re),self.startWorker=()=>{postMessage({Cb:"loaded"});for(let re of H)u(re);self.onmessage=u};for(let re of A.Sb)a[re]&&!a[re].proxy||(a[re]=(...ge)=>{postMessage({Cb:"callHandler",Rb:re,args:ge})},re=="print"&&(h=a[re]),re=="printErr"&&(b=a[re]));w=A.lc,ye(),ee(A.mc)}else if(C==="run"){ae(A.Bb),hi(A.Bb,0,0,1,0,0),Q(),ui(A.Bb),_e||(Qo(),_e=!0);try{oe(A.hc,A.Ib)}catch(H){if(H!="unwind")throw H}}else A.target!=="setimmediate"&&(C==="checkMailbox"?_e&&fn():C&&(b(`worker: received unknown command ${C}`),b(A)))}catch(H){throw Jo(),H}};var Z=u,ee,_e=!1;b=function(...m){m=m.join(" "),console.error(m)},self.alert=function(...m){postMessage({Cb:"alert",text:m.join(" "),jc:wn()})},self.onunhandledrejection=m=>{throw m.reason||m},self.onmessage=u}function ye(){var u=w.buffer;a.HEAP8=R=new Int8Array(u),a.HEAP16=U=new Int16Array(u),a.HEAPU8=N=new Uint8Array(u),a.HEAPU16=q=new Uint16Array(u),a.HEAP32=W=new Int32Array(u),a.HEAPU32=se=new Uint32Array(u),a.HEAPF32=V=new Float32Array(u),a.HEAPF64=G=new Float64Array(u),a.HEAP64=v=new BigInt64Array(u),a.HEAPU64=L=new BigUint64Array(u)}function Ie(){o?startWorker(a):Ye.Da()}o||(w=new WebAssembly.Memory({initial:256,maximum:65536,shared:!0}),ye());var ze,Be=0,Ae=null;function qe(){if(--Be==0&&Ae){var u=Ae;Ae=null,u()}}function ut(u){throw b(u="Aborted("+u+")"),K=!0,u=new WebAssembly.RuntimeError(u+". Build with -sASSERTIONS for more info."),r(u),u}function Ft(){return{a:{L:Re,Aa:O,b:ce,$:fe,A:We,pa:de,X:we,Z:De,qa:ve,na:Ke,ga:gt,ma:Ee,J:et,Y:at,V:$t,oa:Ht,W:St,va:jt,E:Ma,Q:dn,O:Gr,D:zt,v:Ca,r:za,P:Oa,z:Xr,R:_a,ja:ma,T:Eh,aa:Ih,M:Ah,F:Bh,ia:ui,sa:Rh,t:Mh,Ca:Ch,w:Nh,o:Dh,m:Vh,c:ha,Ba:Lh,n:qh,j:Wh,u:Gh,p:Fh,f:jh,s:Xh,l:Kh,e:Yh,k:Zh,h:Qh,g:Jh,d:e2,da:t2,ea:r2,fa:a2,ba:Po,ca:Vo,N:Lo,xa:i2,ua:u2,i:l2,C:d2,G:p2,ta:s2,x:f2,ra:c2,U:h2,q:n2,y:_2,K:m2,S:g2,za:b2,ya:y2,ka:Wo,la:Go,_:lt,B:Fo,I:jo,ha:Xo,H:Ko,a:w,wa:Le}}}var B={840156:(u,m,A,C,H)=>{if(a===void 0||!a.Fb)return 1;if((u=me(Number(u>>>0))).startsWith("./")&&(u=u.substring(2)),!(u=a.Fb.get(u)))return 2;if(m=Number(m>>>0),A=Number(A>>>0),C=Number(C>>>0),m+A>u.byteLength)return 3;try{let re=u.subarray(m,m+A);switch(H){case 0:E().set(re,C>>>0);break;case 1:a.nc?a.nc(C,re):a.cc(C,re);break;default:return 4}return 0}catch{return 4}},840980:(u,m,A)=>{a.Pb(u,E().subarray(m>>>0,m+A>>>0))},841044:()=>a.oc(),841086:u=>{a.Ob(u)},841123:()=>{a.Wb()},841154:()=>{a.Xb()},841183:()=>{a.ac()},841208:u=>a.Vb(u),841241:u=>a.Zb(u),841273:(u,m,A)=>{a.Lb(Number(u),Number(m),Number(A),!0)},841336:(u,m,A)=>{a.Lb(Number(u),Number(m),Number(A))},841393:()=>typeof wasmOffsetConverter<"u",841450:u=>{a.kb("Abs",u,void 0)},841501:u=>{a.kb("Neg",u,void 0)},841552:u=>{a.kb("Floor",u,void 0)},841605:u=>{a.kb("Ceil",u,void 0)},841657:u=>{a.kb("Reciprocal",u,void 0)},841715:u=>{a.kb("Sqrt",u,void 0)},841767:u=>{a.kb("Exp",u,void 0)},841818:u=>{a.kb("Erf",u,void 0)},841869:u=>{a.kb("Sigmoid",u,void 0)},841924:(u,m,A)=>{a.kb("HardSigmoid",u,{alpha:m,beta:A})},842003:u=>{a.kb("Log",u,void 0)},842054:u=>{a.kb("Sin",u,void 0)},842105:u=>{a.kb("Cos",u,void 0)},842156:u=>{a.kb("Tan",u,void 0)},842207:u=>{a.kb("Asin",u,void 0)},842259:u=>{a.kb("Acos",u,void 0)},842311:u=>{a.kb("Atan",u,void 0)},842363:u=>{a.kb("Sinh",u,void 0)},842415:u=>{a.kb("Cosh",u,void 0)},842467:u=>{a.kb("Asinh",u,void 0)},842520:u=>{a.kb("Acosh",u,void 0)},842573:u=>{a.kb("Atanh",u,void 0)},842626:u=>{a.kb("Tanh",u,void 0)},842678:u=>{a.kb("Not",u,void 0)},842729:(u,m,A)=>{a.kb("Clip",u,{min:m,max:A})},842798:u=>{a.kb("Clip",u,void 0)},842850:(u,m)=>{a.kb("Elu",u,{alpha:m})},842908:u=>{a.kb("Gelu",u,void 0)},842960:u=>{a.kb("Relu",u,void 0)},843012:(u,m)=>{a.kb("LeakyRelu",u,{alpha:m})},843076:(u,m)=>{a.kb("ThresholdedRelu",u,{alpha:m})},843146:(u,m)=>{a.kb("Cast",u,{to:m})},843204:u=>{a.kb("Add",u,void 0)},843255:u=>{a.kb("Sub",u,void 0)},843306:u=>{a.kb("Mul",u,void 0)},843357:u=>{a.kb("Div",u,void 0)},843408:u=>{a.kb("Pow",u,void 0)},843459:u=>{a.kb("Equal",u,void 0)},843512:u=>{a.kb("Greater",u,void 0)},843567:u=>{a.kb("GreaterOrEqual",u,void 0)},843629:u=>{a.kb("Less",u,void 0)},843681:u=>{a.kb("LessOrEqual",u,void 0)},843740:(u,m,A,C,H)=>{a.kb("ReduceMean",u,{keepDims:!!m,noopWithEmptyAxes:!!A,axes:C?Array.from(k().subarray(Number(C)>>>0,Number(H)>>>0)):[]})},843915:(u,m,A,C,H)=>{a.kb("ReduceMax",u,{keepDims:!!m,noopWithEmptyAxes:!!A,axes:C?Array.from(k().subarray(Number(C)>>>0,Number(H)>>>0)):[]})},844089:(u,m,A,C,H)=>{a.kb("ReduceMin",u,{keepDims:!!m,noopWithEmptyAxes:!!A,axes:C?Array.from(k().subarray(Number(C)>>>0,Number(H)>>>0)):[]})},844263:(u,m,A,C,H)=>{a.kb("ReduceProd",u,{keepDims:!!m,noopWithEmptyAxes:!!A,axes:C?Array.from(k().subarray(Number(C)>>>0,Number(H)>>>0)):[]})},844438:(u,m,A,C,H)=>{a.kb("ReduceSum",u,{keepDims:!!m,noopWithEmptyAxes:!!A,axes:C?Array.from(k().subarray(Number(C)>>>0,Number(H)>>>0)):[]})},844612:(u,m,A,C,H)=>{a.kb("ReduceL1",u,{keepDims:!!m,noopWithEmptyAxes:!!A,axes:C?Array.from(k().subarray(Number(C)>>>0,Number(H)>>>0)):[]})},844785:(u,m,A,C,H)=>{a.kb("ReduceL2",u,{keepDims:!!m,noopWithEmptyAxes:!!A,axes:C?Array.from(k().subarray(Number(C)>>>0,Number(H)>>>0)):[]})},844958:(u,m,A,C,H)=>{a.kb("ReduceLogSum",u,{keepDims:!!m,noopWithEmptyAxes:!!A,axes:C?Array.from(k().subarray(Number(C)>>>0,Number(H)>>>0)):[]})},845135:(u,m,A,C,H)=>{a.kb("ReduceSumSquare",u,{keepDims:!!m,noopWithEmptyAxes:!!A,axes:C?Array.from(k().subarray(Number(C)>>>0,Number(H)>>>0)):[]})},845315:(u,m,A,C,H)=>{a.kb("ReduceLogSumExp",u,{keepDims:!!m,noopWithEmptyAxes:!!A,axes:C?Array.from(k().subarray(Number(C)>>>0,Number(H)>>>0)):[]})},845495:u=>{a.kb("Where",u,void 0)},845548:(u,m,A)=>{a.kb("Transpose",u,{perm:m?Array.from(k().subarray(Number(m)>>>0,Number(A)>>>0)):[]})},845672:(u,m,A,C)=>{a.kb("DepthToSpace",u,{blocksize:m,mode:me(A),format:C?"NHWC":"NCHW"})},845805:(u,m,A,C)=>{a.kb("DepthToSpace",u,{blocksize:m,mode:me(A),format:C?"NHWC":"NCHW"})},845938:(u,m,A,C,H,re,ge,xe,Me,Ge,nt,pt,bt,qt,ba)=>{a.kb("ConvTranspose",u,{format:Me?"NHWC":"NCHW",autoPad:m,dilations:[A],group:C,kernelShape:[H],pads:[re,ge],strides:[xe],wIsConst:()=>!!F()[Ge>>>0],outputPadding:nt?Array.from(k().subarray(Number(nt)>>>0,Number(pt)>>>0)):[],outputShape:bt?Array.from(k().subarray(Number(bt)>>>0,Number(qt)>>>0)):[],activation:me(ba)})},846371:(u,m,A,C,H,re,ge,xe,Me,Ge,nt,pt,bt,qt)=>{a.kb("ConvTranspose",u,{format:xe?"NHWC":"NCHW",autoPad:m,dilations:Array.from(k().subarray(Number(A)>>>0,2+(Number(A)>>>0)>>>0)),group:C,kernelShape:Array.from(k().subarray(Number(H)>>>0,2+(Number(H)>>>0)>>>0)),pads:Array.from(k().subarray(Number(re)>>>0,4+(Number(re)>>>0)>>>0)),strides:Array.from(k().subarray(Number(ge)>>>0,2+(Number(ge)>>>0)>>>0)),wIsConst:()=>!!F()[Me>>>0],outputPadding:Ge?Array.from(k().subarray(Number(Ge)>>>0,Number(nt)>>>0)):[],outputShape:pt?Array.from(k().subarray(Number(pt)>>>0,Number(bt)>>>0)):[],activation:me(qt)})},847032:(u,m,A,C,H,re,ge,xe,Me,Ge,nt,pt,bt,qt,ba)=>{a.kb("ConvTranspose",u,{format:Me?"NHWC":"NCHW",autoPad:m,dilations:[A],group:C,kernelShape:[H],pads:[re,ge],strides:[xe],wIsConst:()=>!!F()[Ge>>>0],outputPadding:nt?Array.from(k().subarray(Number(nt)>>>0,Number(pt)>>>0)):[],outputShape:bt?Array.from(k().subarray(Number(bt)>>>0,Number(qt)>>>0)):[],activation:me(ba)})},847465:(u,m,A,C,H,re,ge,xe,Me,Ge,nt,pt,bt,qt)=>{a.kb("ConvTranspose",u,{format:xe?"NHWC":"NCHW",autoPad:m,dilations:Array.from(k().subarray(Number(A)>>>0,2+(Number(A)>>>0)>>>0)),group:C,kernelShape:Array.from(k().subarray(Number(H)>>>0,2+(Number(H)>>>0)>>>0)),pads:Array.from(k().subarray(Number(re)>>>0,4+(Number(re)>>>0)>>>0)),strides:Array.from(k().subarray(Number(ge)>>>0,2+(Number(ge)>>>0)>>>0)),wIsConst:()=>!!F()[Me>>>0],outputPadding:Ge?Array.from(k().subarray(Number(Ge)>>>0,Number(nt)>>>0)):[],outputShape:pt?Array.from(k().subarray(Number(pt)>>>0,Number(bt)>>>0)):[],activation:me(qt)})},848126:(u,m)=>{a.kb("GlobalAveragePool",u,{format:m?"NHWC":"NCHW"})},848217:(u,m,A,C,H,re,ge,xe,Me,Ge,nt,pt,bt,qt)=>{a.kb("AveragePool",u,{format:qt?"NHWC":"NCHW",auto_pad:m,ceil_mode:A,count_include_pad:C,storage_order:H,dilations:re?Array.from(k().subarray(Number(re)>>>0,Number(ge)>>>0)):[],kernel_shape:xe?Array.from(k().subarray(Number(xe)>>>0,Number(Me)>>>0)):[],pads:Ge?Array.from(k().subarray(Number(Ge)>>>0,Number(nt)>>>0)):[],strides:pt?Array.from(k().subarray(Number(pt)>>>0,Number(bt)>>>0)):[]})},848696:(u,m)=>{a.kb("GlobalAveragePool",u,{format:m?"NHWC":"NCHW"})},848787:(u,m,A,C,H,re,ge,xe,Me,Ge,nt,pt,bt,qt)=>{a.kb("AveragePool",u,{format:qt?"NHWC":"NCHW",auto_pad:m,ceil_mode:A,count_include_pad:C,storage_order:H,dilations:re?Array.from(k().subarray(Number(re)>>>0,Number(ge)>>>0)):[],kernel_shape:xe?Array.from(k().subarray(Number(xe)>>>0,Number(Me)>>>0)):[],pads:Ge?Array.from(k().subarray(Number(Ge)>>>0,Number(nt)>>>0)):[],strides:pt?Array.from(k().subarray(Number(pt)>>>0,Number(bt)>>>0)):[]})},849266:(u,m)=>{a.kb("GlobalMaxPool",u,{format:m?"NHWC":"NCHW"})},849353:(u,m,A,C,H,re,ge,xe,Me,Ge,nt,pt,bt,qt)=>{a.kb("MaxPool",u,{format:qt?"NHWC":"NCHW",auto_pad:m,ceil_mode:A,count_include_pad:C,storage_order:H,dilations:re?Array.from(k().subarray(Number(re)>>>0,Number(ge)>>>0)):[],kernel_shape:xe?Array.from(k().subarray(Number(xe)>>>0,Number(Me)>>>0)):[],pads:Ge?Array.from(k().subarray(Number(Ge)>>>0,Number(nt)>>>0)):[],strides:pt?Array.from(k().subarray(Number(pt)>>>0,Number(bt)>>>0)):[]})},849828:(u,m)=>{a.kb("GlobalMaxPool",u,{format:m?"NHWC":"NCHW"})},849915:(u,m,A,C,H,re,ge,xe,Me,Ge,nt,pt,bt,qt)=>{a.kb("MaxPool",u,{format:qt?"NHWC":"NCHW",auto_pad:m,ceil_mode:A,count_include_pad:C,storage_order:H,dilations:re?Array.from(k().subarray(Number(re)>>>0,Number(ge)>>>0)):[],kernel_shape:xe?Array.from(k().subarray(Number(xe)>>>0,Number(Me)>>>0)):[],pads:Ge?Array.from(k().subarray(Number(Ge)>>>0,Number(nt)>>>0)):[],strides:pt?Array.from(k().subarray(Number(pt)>>>0,Number(bt)>>>0)):[]})},850390:(u,m,A,C,H)=>{a.kb("Gemm",u,{alpha:m,beta:A,transA:C,transB:H})},850494:u=>{a.kb("MatMul",u,void 0)},850548:(u,m,A,C)=>{a.kb("ArgMax",u,{keepDims:!!m,selectLastIndex:!!A,axis:C})},850656:(u,m,A,C)=>{a.kb("ArgMin",u,{keepDims:!!m,selectLastIndex:!!A,axis:C})},850764:(u,m)=>{a.kb("Softmax",u,{axis:m})},850827:(u,m)=>{a.kb("Concat",u,{axis:m})},850887:(u,m,A,C,H)=>{a.kb("Split",u,{axis:m,numOutputs:A,splitSizes:C?Array.from(k().subarray(Number(C)>>>0,Number(H)>>>0)):[]})},851043:u=>{a.kb("Expand",u,void 0)},851097:(u,m)=>{a.kb("Gather",u,{axis:Number(m)})},851168:(u,m)=>{a.kb("GatherElements",u,{axis:Number(m)})},851247:(u,m)=>{a.kb("GatherND",u,{batch_dims:Number(m)})},851326:(u,m,A,C,H,re,ge,xe,Me,Ge,nt)=>{a.kb("Resize",u,{antialias:m,axes:A?Array.from(k().subarray(Number(A)>>>0,Number(C)>>>0)):[],coordinateTransformMode:me(H),cubicCoeffA:re,excludeOutside:ge,extrapolationValue:xe,keepAspectRatioPolicy:me(Me),mode:me(Ge),nearestMode:me(nt)})},851688:(u,m,A,C,H,re,ge)=>{a.kb("Slice",u,{starts:m?Array.from(k().subarray(Number(m)>>>0,Number(A)>>>0)):[],ends:C?Array.from(k().subarray(Number(C)>>>0,Number(H)>>>0)):[],axes:re?Array.from(k().subarray(Number(re)>>>0,Number(ge)>>>0)):[]})},851952:u=>{a.kb("Tile",u,void 0)},852004:(u,m,A)=>{a.kb("InstanceNormalization",u,{epsilon:m,format:A?"NHWC":"NCHW"})},852118:(u,m,A)=>{a.kb("InstanceNormalization",u,{epsilon:m,format:A?"NHWC":"NCHW"})},852232:u=>{a.kb("Range",u,void 0)},852285:(u,m)=>{a.kb("Einsum",u,{equation:me(m)})},852366:(u,m,A,C,H)=>{a.kb("Pad",u,{mode:m,value:A,pads:C?Array.from(k().subarray(Number(C)>>>0,Number(H)>>>0)):[]})},852509:(u,m,A,C,H,re)=>{a.kb("BatchNormalization",u,{epsilon:m,momentum:A,spatial:!!H,trainingMode:!!C,format:re?"NHWC":"NCHW"})},852678:(u,m,A,C,H,re)=>{a.kb("BatchNormalization",u,{epsilon:m,momentum:A,spatial:!!H,trainingMode:!!C,format:re?"NHWC":"NCHW"})},852847:(u,m,A)=>{a.kb("CumSum",u,{exclusive:Number(m),reverse:Number(A)})},852944:(u,m,A)=>{a.kb("DequantizeLinear",u,{axis:m,blockSize:A})},853034:(u,m,A,C,H)=>{a.kb("GridSample",u,{align_corners:m,mode:me(A),padding_mode:me(C),format:H?"NHWC":"NCHW"})},853204:(u,m,A,C,H)=>{a.kb("GridSample",u,{align_corners:m,mode:me(A),padding_mode:me(C),format:H?"NHWC":"NCHW"})},853374:(u,m)=>{a.kb("ScatterND",u,{reduction:me(m)})},853459:(u,m,A,C,H,re,ge,xe,Me)=>{a.kb("Attention",u,{numHeads:m,isUnidirectional:A,maskFilterValue:C,scale:H,doRotary:re,qkvHiddenSizes:ge?Array.from(k().subarray(Number(xe)>>>0,Number(xe)+ge>>>0)):[],pastPresentShareBuffer:!!Me})},853731:u=>{a.kb("BiasAdd",u,void 0)},853786:u=>{a.kb("BiasSplitGelu",u,void 0)},853847:u=>{a.kb("FastGelu",u,void 0)},853903:(u,m,A,C,H,re,ge,xe,Me,Ge,nt,pt,bt,qt,ba,$2)=>{a.kb("Conv",u,{format:pt?"NHWC":"NCHW",auto_pad:m,dilations:A?Array.from(k().subarray(Number(A)>>>0,Number(C)>>>0)):[],group:H,kernel_shape:re?Array.from(k().subarray(Number(re)>>>0,Number(ge)>>>0)):[],pads:xe?Array.from(k().subarray(Number(xe)>>>0,Number(Me)>>>0)):[],strides:Ge?Array.from(k().subarray(Number(Ge)>>>0,Number(nt)>>>0)):[],w_is_const:()=>!!F()[Number(bt)>>>0],activation:me(qt),activation_params:ba?Array.from(te().subarray(Number(ba)>>>0,Number($2)>>>0)):[]})},854487:u=>{a.kb("Gelu",u,void 0)},854539:(u,m,A,C,H,re,ge,xe,Me)=>{a.kb("GroupQueryAttention",u,{numHeads:m,kvNumHeads:A,scale:C,softcap:H,doRotary:re,rotaryInterleaved:ge,smoothSoftmax:xe,localWindowSize:Me})},854756:(u,m,A,C)=>{a.kb("LayerNormalization",u,{axis:m,epsilon:A,simplified:!!C})},854867:(u,m,A,C)=>{a.kb("LayerNormalization",u,{axis:m,epsilon:A,simplified:!!C})},854978:(u,m,A,C,H,re)=>{a.kb("MatMulNBits",u,{k:m,n:A,accuracyLevel:C,bits:H,blockSize:re})},855105:(u,m,A,C,H,re)=>{a.kb("MultiHeadAttention",u,{numHeads:m,isUnidirectional:A,maskFilterValue:C,scale:H,doRotary:re})},855264:(u,m)=>{a.kb("QuickGelu",u,{alpha:m})},855328:(u,m,A,C,H)=>{a.kb("RotaryEmbedding",u,{interleaved:!!m,numHeads:A,rotaryEmbeddingDim:C,scale:H})},855467:(u,m,A)=>{a.kb("SkipLayerNormalization",u,{epsilon:m,simplified:!!A})},855569:(u,m,A)=>{a.kb("SkipLayerNormalization",u,{epsilon:m,simplified:!!A})},855671:(u,m,A,C)=>{a.kb("GatherBlockQuantized",u,{gatherAxis:m,quantizeAxis:A,blockSize:C})},855792:u=>{a.$b(u)},855826:(u,m)=>a.bc(Number(u),Number(m),a.Gb.ec,a.Gb.errors)};function O(u,m,A){return Mo(async()=>{await a.Yb(Number(u),Number(m),Number(A))})}function Re(){return typeof wasmOffsetConverter<"u"}class Ne{name="ExitStatus";constructor(m){this.message=`Program terminated with exit(${m})`,this.status=m}}var Ze=u=>{u.terminate(),u.onmessage=()=>{}},je=[],Pe=u=>{wt.length==0&&(j(),ie(wt[0]));var m=wt.pop();if(!m)return 6;st.push(m),P[u.Bb]=m,m.Bb=u.Bb;var A={Cb:"run",hc:u.fc,Ib:u.Ib,Bb:u.Bb};return m.postMessage(A,u.Nb),0},Ce=0,Ve=(u,m,...A)=>{for(var C=2*A.length,H=gi(),re=mi(8*C),ge=re>>>3,xe=0;xe<A.length;xe++){var Me=A[xe];typeof Me=="bigint"?(v[ge+2*xe]=1n,v[ge+2*xe+1]=Me):(v[ge+2*xe]=0n,le()[ge+2*xe+1>>>0]=Me)}return u=eu(u,0,C,re,m),$n(H),u};function Le(u){if(o)return Ve(0,1,u);if($=u,!(0<Ce)){for(var m of st)Ze(m);for(m of wt)Ze(m);wt=[],st=[],P={},K=!0}y(0,new Ne(u))}function Te(u){if(o)return Ve(1,0,u);lt(u)}var lt=u=>{if($=u,o)throw Te(u),"unwind";Le(u)},wt=[],st=[],D=[],P={},Y=u=>{var m=u.Bb;delete P[m],wt.push(u),st.splice(st.indexOf(u),1),u.Bb=0,tu(m)};function Q(){D.forEach(u=>u())}var ie=u=>new Promise(m=>{u.onmessage=H=>{var re=(H=H.data).Cb;if(H.Hb&&H.Hb!=wn()){var ge=P[H.Hb];ge?ge.postMessage(H,H.Nb):b(`Internal error! Worker sent a message "${re}" to target pthread ${H.Hb}, but that thread no longer exists!`)}else re==="checkMailbox"?fn():re==="spawnThread"?Pe(H):re==="cleanupThread"?Y(P[H.ic]):re==="loaded"?(u.loaded=!0,m(u)):re==="alert"?alert(`Thread ${H.jc}: ${H.text}`):H.target==="setimmediate"?u.postMessage(H):re==="callHandler"?a[H.Rb](...H.args):re&&b(`worker sent an unknown command ${re}`)},u.onerror=H=>{throw b(`worker sent an error! ${H.filename}:${H.lineno}: ${H.message}`),H};var A,C=[];for(A of[])a.propertyIsEnumerable(A)&&C.push(A);u.postMessage({Cb:"load",Sb:C,lc:w,mc:d})});function j(){var u=new Worker((()=>{let m=URL;return import.meta.url>"file:"&&import.meta.url<"file;"?new m("ort.bundle.min.mjs",import.meta.url):new URL(import.meta.url)})(),{type:"module",workerData:"em-pthread",name:"em-pthread"});wt.push(u)}var ae=u=>{ye();var m=z()[u+52>>>2>>>0];u=z()[u+56>>>2>>>0],nu(m,m-u),$n(m)},oe=(u,m)=>{Ce=0,u=iu(u,m),0<Ce?$=u:_i(u)};class ne{constructor(m){this.Jb=m-24}}function ce(u,m,A){var C=new ne(u>>>=0);throw m>>>=0,A>>>=0,z()[C.Jb+16>>>2>>>0]=0,z()[C.Jb+4>>>2>>>0]=m,z()[C.Jb+8>>>2>>>0]=A,u}function ue(u,m,A,C){return o?Ve(2,1,u,m,A,C):fe(u,m,A,C)}function fe(u,m,A,C){if(u>>>=0,A>>>=0,C>>>=0,l===void 0)return 6;var H=[];return o&&H.length===0?ue(u,m>>>=0,A,C):(u={fc:A,Bb:u,Ib:C,Nb:H},o?(u.Cb="spawnThread",postMessage(u,H),0):Pe(u))}var ke=typeof TextDecoder<"u"?new TextDecoder:void 0,Xe=(u,m=0,A=NaN)=>{var C=(m>>>=0)+A;for(A=m;u[A]&&!(A>=C);)++A;if(16<A-m&&u.buffer&&ke)return ke.decode(u.buffer instanceof ArrayBuffer?u.subarray(m,A):u.slice(m,A));for(C="";m<A;){var H=u[m++];if(128&H){var re=63&u[m++];if((224&H)==192)C+=String.fromCharCode((31&H)<<6|re);else{var ge=63&u[m++];65536>(H=(240&H)==224?(15&H)<<12|re<<6|ge:(7&H)<<18|re<<12|ge<<6|63&u[m++])?C+=String.fromCharCode(H):(H-=65536,C+=String.fromCharCode(55296|H>>10,56320|1023&H))}}else C+=String.fromCharCode(H)}return C},me=(u,m)=>(u>>>=0)?Xe(E(),u,m):"";function We(u,m,A){return o?Ve(3,1,u,m,A):0}function de(u,m){if(o)return Ve(4,1,u,m)}var Oe=u=>{for(var m=0,A=0;A<u.length;++A){var C=u.charCodeAt(A);127>=C?m++:2047>=C?m+=2:55296<=C&&57343>=C?(m+=4,++A):m+=3}return m},Je=(u,m,A)=>{var C=E();if(m>>>=0,0<A){var H=m;A=m+A-1;for(var re=0;re<u.length;++re){var ge=u.charCodeAt(re);if(55296<=ge&&57343>=ge&&(ge=65536+((1023&ge)<<10)|1023&u.charCodeAt(++re)),127>=ge){if(m>=A)break;C[m++>>>0]=ge}else{if(2047>=ge){if(m+1>=A)break;C[m++>>>0]=192|ge>>6}else{if(65535>=ge){if(m+2>=A)break;C[m++>>>0]=224|ge>>12}else{if(m+3>=A)break;C[m++>>>0]=240|ge>>18,C[m++>>>0]=128|ge>>12&63}C[m++>>>0]=128|ge>>6&63}C[m++>>>0]=128|63&ge}}C[m>>>0]=0,u=m-H}else u=0;return u};function we(u,m){if(o)return Ve(5,1,u,m)}function De(u,m,A){if(o)return Ve(6,1,u,m,A)}function ve(u,m,A){return o?Ve(7,1,u,m,A):0}function Ke(u,m){if(o)return Ve(8,1,u,m)}function gt(u,m,A){if(o)return Ve(9,1,u,m,A)}function Ee(u,m,A,C){if(o)return Ve(10,1,u,m,A,C)}function et(u,m,A,C){if(o)return Ve(11,1,u,m,A,C)}function at(u,m,A,C){if(o)return Ve(12,1,u,m,A,C)}function $t(u){if(o)return Ve(13,1,u)}function Ht(u,m){if(o)return Ve(14,1,u,m)}function St(u,m,A){if(o)return Ve(15,1,u,m,A)}var xt,It,jt=()=>ut(""),kt=u=>{for(var m="";E()[u>>>0];)m+=xt[E()[u++>>>0]];return m},Xt={},Kt={},Dt={};function Ct(u,m,A={}){return(function(C,H,re={}){var ge=H.name;if(!C)throw new It(`type "${ge}" must have a positive integer typeid pointer`);if(Kt.hasOwnProperty(C)){if(re.Tb)return;throw new It(`Cannot register type '${ge}' twice`)}Kt[C]=H,delete Dt[C],Xt.hasOwnProperty(C)&&(H=Xt[C],delete Xt[C],H.forEach(xe=>xe()))})(u,m,A)}var Er=(u,m,A)=>{switch(m){case 1:return A?C=>F()[C>>>0]:C=>E()[C>>>0];case 2:return A?C=>x()[C>>>1>>>0]:C=>T()[C>>>1>>>0];case 4:return A?C=>k()[C>>>2>>>0]:C=>z()[C>>>2>>>0];case 8:return A?C=>v[C>>>3]:C=>L[C>>>3];default:throw new TypeError(`invalid integer width (${m}): ${u}`)}};function Ma(u,m,A){A>>>=0,Ct(u>>>=0,{name:m=kt(m>>>0),fromWireType:C=>C,toWireType:function(C,H){if(typeof H!="bigint"&&typeof H!="number")throw H=H===null?"null":(C=typeof H)=="object"||C==="array"||C==="function"?H.toString():""+H,new TypeError(`Cannot convert "${H}" to ${this.name}`);return typeof H=="number"&&(H=BigInt(H)),H},Db:lr,readValueFromPointer:Er(m,A,m.indexOf("u")==-1),Eb:null})}var lr=8;function dn(u,m,A,C){Ct(u>>>=0,{name:m=kt(m>>>0),fromWireType:function(H){return!!H},toWireType:function(H,re){return re?A:C},Db:lr,readValueFromPointer:function(H){return this.fromWireType(E()[H>>>0])},Eb:null})}var ca=[],dt=[];function ha(u){9<(u>>>=0)&&--dt[u+1]==0&&(dt[u]=void 0,ca.push(u))}var Pt=u=>{if(!u)throw new It("Cannot use deleted val. handle = "+u);return dt[u]},Ut=u=>{switch(u){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:let m=ca.pop()||dt.length;return dt[m]=u,dt[m+1]=1,m}};function Wr(u){return this.fromWireType(z()[u>>>2>>>0])}var pn={name:"emscripten::val",fromWireType:u=>{var m=Pt(u);return ha(u),m},toWireType:(u,m)=>Ut(m),Db:lr,readValueFromPointer:Wr,Eb:null};function Gr(u){return Ct(u>>>0,pn)}var si=(u,m)=>{switch(m){case 4:return function(A){return this.fromWireType(te()[A>>>2>>>0])};case 8:return function(A){return this.fromWireType(le()[A>>>3>>>0])};default:throw new TypeError(`invalid float width (${m}): ${u}`)}};function zt(u,m,A){A>>>=0,Ct(u>>>=0,{name:m=kt(m>>>0),fromWireType:C=>C,toWireType:(C,H)=>H,Db:lr,readValueFromPointer:si(m,A),Eb:null})}function Ca(u,m,A,C,H){if(u>>>=0,A>>>=0,m=kt(m>>>0),H===-1&&(H=4294967295),H=xe=>xe,C===0){var re=32-8*A;H=xe=>xe<<re>>>re}var ge=m.includes("unsigned")?function(xe,Me){return Me>>>0}:function(xe,Me){return Me};Ct(u,{name:m,fromWireType:H,toWireType:ge,Db:lr,readValueFromPointer:Er(m,A,C!==0),Eb:null})}function za(u,m,A){function C(re){var ge=z()[re>>>2>>>0];return re=z()[re+4>>>2>>>0],new H(F().buffer,re,ge)}var H=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array][m];Ct(u>>>=0,{name:A=kt(A>>>0),fromWireType:C,Db:lr,readValueFromPointer:C},{Tb:!0})}function Oa(u,m){Ct(u>>>=0,{name:m=kt(m>>>0),fromWireType:function(A){for(var C,H=z()[A>>>2>>>0],re=A+4,ge=re,xe=0;xe<=H;++xe){var Me=re+xe;xe!=H&&E()[Me>>>0]!=0||(ge=me(ge,Me-ge),C===void 0?C=ge:(C+="\0",C+=ge),ge=Me+1)}return $r(A),C},toWireType:function(A,C){C instanceof ArrayBuffer&&(C=new Uint8Array(C));var H=typeof C=="string";if(!(H||C instanceof Uint8Array||C instanceof Uint8ClampedArray||C instanceof Int8Array))throw new It("Cannot pass non-string to std::string");var re=H?Oe(C):C.length,ge=vn(4+re+1),xe=ge+4;if(z()[ge>>>2>>>0]=re,H)Je(C,xe,re+1);else if(H)for(H=0;H<re;++H){var Me=C.charCodeAt(H);if(255<Me)throw $r(ge),new It("String has UTF-16 code units that do not fit in 8 bits");E()[xe+H>>>0]=Me}else for(H=0;H<re;++H)E()[xe+H>>>0]=C[H];return A!==null&&A.push($r,ge),ge},Db:lr,readValueFromPointer:Wr,Eb(A){$r(A)}})}var Lt=typeof TextDecoder<"u"?new TextDecoder("utf-16le"):void 0,Fr=(u,m)=>{for(var A=u>>1,C=A+m/2;!(A>=C)&&T()[A>>>0];)++A;if(32<(A<<=1)-u&&Lt)return Lt.decode(E().slice(u,A));for(A="",C=0;!(C>=m/2);++C){var H=x()[u+2*C>>>1>>>0];if(H==0)break;A+=String.fromCharCode(H)}return A},Ir=(u,m,A)=>{if(A??=2147483647,2>A)return 0;var C=m;A=(A-=2)<2*u.length?A/2:u.length;for(var H=0;H<A;++H){var re=u.charCodeAt(H);x()[m>>>1>>>0]=re,m+=2}return x()[m>>>1>>>0]=0,m-C},Na=u=>2*u.length,Ar=(u,m)=>{for(var A=0,C="";!(A>=m/4);){var H=k()[u+4*A>>>2>>>0];if(H==0)break;++A,65536<=H?(H-=65536,C+=String.fromCharCode(55296|H>>10,56320|1023&H)):C+=String.fromCharCode(H)}return C},Da=(u,m,A)=>{if(m>>>=0,A??=2147483647,4>A)return 0;var C=m;A=C+A-4;for(var H=0;H<u.length;++H){var re=u.charCodeAt(H);if(55296<=re&&57343>=re&&(re=65536+((1023&re)<<10)|1023&u.charCodeAt(++H)),k()[m>>>2>>>0]=re,(m+=4)+4>A)break}return k()[m>>>2>>>0]=0,m-C},jr=u=>{for(var m=0,A=0;A<u.length;++A){var C=u.charCodeAt(A);55296<=C&&57343>=C&&++A,m+=4}return m};function Xr(u,m,A){if(u>>>=0,m>>>=0,A=kt(A>>>=0),m===2)var C=Fr,H=Ir,re=Na,ge=xe=>T()[xe>>>1>>>0];else m===4&&(C=Ar,H=Da,re=jr,ge=xe=>z()[xe>>>2>>>0]);Ct(u,{name:A,fromWireType:xe=>{for(var Me,Ge=z()[xe>>>2>>>0],nt=xe+4,pt=0;pt<=Ge;++pt){var bt=xe+4+pt*m;pt!=Ge&&ge(bt)!=0||(nt=C(nt,bt-nt),Me===void 0?Me=nt:(Me+="\0",Me+=nt),nt=bt+m)}return $r(xe),Me},toWireType:(xe,Me)=>{if(typeof Me!="string")throw new It(`Cannot pass non-string to C++ string type ${A}`);var Ge=re(Me),nt=vn(4+Ge+m);return z()[nt>>>2>>>0]=Ge/m,H(Me,nt+4,Ge+m),xe!==null&&xe.push($r,nt),nt},Db:lr,readValueFromPointer:Wr,Eb(xe){$r(xe)}})}function _a(u,m){Ct(u>>>=0,{Ub:!0,name:m=kt(m>>>0),Db:0,fromWireType:()=>{},toWireType:()=>{}})}function ma(u){hi(u>>>0,!s,1,!i,131072,!1),Q()}var oi=u=>{if(!K)try{if(u(),!(0<Ce))try{o?_i($):lt($)}catch(m){m instanceof Ne||m=="unwind"||y(0,m)}}catch(m){m instanceof Ne||m=="unwind"||y(0,m)}};function ui(u){u>>>=0,typeof Atomics.kc=="function"&&(Atomics.kc(k(),u>>>2,u).value.then(fn),u+=128,Atomics.store(k(),u>>>2,1))}var fn=()=>{var u=wn();u&&(ui(u),oi(au))};function Eh(u,m){(u>>>=0)==m>>>0?setTimeout(fn):o?postMessage({Hb:u,Cb:"checkMailbox"}):(u=P[u])&&u.postMessage({Cb:"checkMailbox"})}var li=[];function Ih(u,m,A,C,H){for(m>>>=0,C/=2,li.length=C,A=H>>>0>>>3,H=0;H<C;H++)li[H]=v[A+2*H]?v[A+2*H+1]:le()[A+2*H+1>>>0];return(m?B[m]:v2[u])(...li)}var Ah=()=>{Ce=0};function Bh(u){u>>>=0,o?postMessage({Cb:"cleanupThread",ic:u}):Y(P[u])}function Rh(u){}var cn=(u,m)=>{var A=Kt[u];if(A===void 0)throw u=Zo(u),A=kt(u),$r(u),new It(`${m} has unknown type ${A}`);return A},Io=(u,m,A)=>{var C=[];return u=u.toWireType(C,A),C.length&&(z()[m>>>2>>>0]=Ut(C)),u};function Mh(u,m,A){return m>>>=0,A>>>=0,u=Pt(u>>>0),m=cn(m,"emval::as"),Io(m,A,u)}function Ch(u,m){return m>>>=0,u=Pt(u>>>0),(m=cn(m,"emval::as")).toWireType(null,u)}var hn=u=>{try{u()}catch(m){ut(m)}},Nr=0,vr=null,Ao=0,_n=[],Bo={},Ro={},zh=0,di=null,Oh=[];function Mo(u){return(function(m){if(!K){if(Nr===0){var A=!1,C=!1;m((H=0)=>{if(!K&&(Ao=H,A=!0,C)){Nr=2,hn(()=>uu(vr)),typeof MainLoop<"u"&&MainLoop.Qb&&MainLoop.resume(),H=!1;try{var re=(function(){var Me=k()[vr+8>>>2>>>0];return Me=Ye[Ro[Me]],--Ce,Me()})()}catch(Me){re=Me,H=!0}var ge=!1;if(!vr){var xe=di;xe&&(di=null,(H?xe.reject:xe.resolve)(re),ge=!0)}if(H&&!ge)throw re}}),C=!0,A||(Nr=1,vr=(function(){var H=vn(65548),re=H+12;z()[H>>>2>>>0]=re,z()[H+4>>>2>>>0]=re+65536,re=_n[0];var ge=Bo[re];return ge===void 0&&(ge=zh++,Bo[re]=ge,Ro[ge]=re),re=ge,k()[H+8>>>2>>>0]=re,H})(),typeof MainLoop<"u"&&MainLoop.Qb&&MainLoop.pause(),hn(()=>su(vr)))}else Nr===2?(Nr=0,hn(lu),$r(vr),vr=null,Oh.forEach(oi)):ut(`invalid state: ${Nr}`);return Ao}})(m=>{u().then(m)})}function Nh(u){return u>>>=0,Mo(async()=>{var m=await Pt(u);return Ut(m)})}var mn=[];function Dh(u,m,A,C){return A>>>=0,C>>>=0,(u=mn[u>>>0])(null,m=Pt(m>>>0),A,C)}var Ph={},gn=u=>{var m=Ph[u];return m===void 0?kt(u):m};function Vh(u,m,A,C,H){return A>>>=0,C>>>=0,H>>>=0,(u=mn[u>>>0])(m=Pt(m>>>0),m[A=gn(A)],C,H)}function Lh(u,m){return m>>>=0,(u=Pt(u>>>0))==Pt(m)}var Co=()=>typeof globalThis=="object"?globalThis:Function("return this")();function qh(u){return(u>>>=0)==0?Ut(Co()):(u=gn(u),Ut(Co()[u]))}var Hh=u=>{var m=mn.length;return mn.push(u),m},Uh=(u,m)=>{for(var A=Array(u),C=0;C<u;++C)A[C]=cn(z()[m+4*C>>>2>>>0],"parameter "+C);return A},zo=(u,m)=>Object.defineProperty(m,"name",{value:u});function Wh(u,m,A){var C=(m=Uh(u,m>>>0)).shift();u--;var H=`return function (obj, func, destructorsRef, args) {
`,re=0,ge=[];A===0&&ge.push("obj");for(var xe=["retType"],Me=[C],Ge=0;Ge<u;++Ge)ge.push("arg"+Ge),xe.push("argType"+Ge),Me.push(m[Ge]),H+=`  var arg${Ge} = argType${Ge}.readValueFromPointer(args${re?"+"+re:""});
`,re+=m[Ge].Db;return H+=`  var rv = ${A===1?"new func":"func.call"}(${ge.join(", ")});
`,C.Ub||(xe.push("emval_returnValue"),Me.push(Io),H+=`  return emval_returnValue(retType, destructorsRef, rv);
`),xe.push(H+`};
`),u=(function(nt){var pt=Function;if(!(pt instanceof Function))throw new TypeError(`new_ called with constructor type ${typeof pt} which is not a function`);var bt=zo(pt.name||"unknownFunctionName",function(){});return bt.prototype=pt.prototype,bt=new bt,(nt=pt.apply(bt,nt))instanceof Object?nt:bt})(xe)(...Me),A=`methodCaller<(${m.map(nt=>nt.name).join(", ")}) => ${C.name}>`,Hh(zo(A,u))}function Gh(u){return u=gn(u>>>0),Ut(a[u])}function Fh(u,m){return m>>>=0,u=Pt(u>>>0),m=Pt(m),Ut(u[m])}function jh(u){9<(u>>>=0)&&(dt[u+1]+=1)}function Xh(){return Ut([])}function Kh(u){u=Pt(u>>>0);for(var m=Array(u.length),A=0;A<u.length;A++)m[A]=u[A];return Ut(m)}function Yh(u){return Ut(gn(u>>>0))}function Zh(){return Ut({})}function Qh(u){for(var m=Pt(u>>>=0);m.length;){var A=m.pop();m.pop()(A)}ha(u)}function Jh(u,m,A){m>>>=0,A>>>=0,u=Pt(u>>>0),m=Pt(m),A=Pt(A),u[m]=A}function e2(u,m){return m>>>=0,u=(u=cn(u>>>0,"_emval_take_value")).readValueFromPointer(m),Ut(u)}function t2(u,m){u=-9007199254740992>u||9007199254740992<u?NaN:Number(u),m>>>=0,u=new Date(1e3*u),k()[m>>>2>>>0]=u.getUTCSeconds(),k()[m+4>>>2>>>0]=u.getUTCMinutes(),k()[m+8>>>2>>>0]=u.getUTCHours(),k()[m+12>>>2>>>0]=u.getUTCDate(),k()[m+16>>>2>>>0]=u.getUTCMonth(),k()[m+20>>>2>>>0]=u.getUTCFullYear()-1900,k()[m+24>>>2>>>0]=u.getUTCDay(),u=(u.getTime()-Date.UTC(u.getUTCFullYear(),0,1,0,0,0,0))/864e5|0,k()[m+28>>>2>>>0]=u}var Oo=u=>u%4==0&&(u%100!=0||u%400==0),No=[0,31,60,91,121,152,182,213,244,274,305,335],Do=[0,31,59,90,120,151,181,212,243,273,304,334];function r2(u,m){u=-9007199254740992>u||9007199254740992<u?NaN:Number(u),m>>>=0,u=new Date(1e3*u),k()[m>>>2>>>0]=u.getSeconds(),k()[m+4>>>2>>>0]=u.getMinutes(),k()[m+8>>>2>>>0]=u.getHours(),k()[m+12>>>2>>>0]=u.getDate(),k()[m+16>>>2>>>0]=u.getMonth(),k()[m+20>>>2>>>0]=u.getFullYear()-1900,k()[m+24>>>2>>>0]=u.getDay();var A=(Oo(u.getFullYear())?No:Do)[u.getMonth()]+u.getDate()-1|0;k()[m+28>>>2>>>0]=A,k()[m+36>>>2>>>0]=-60*u.getTimezoneOffset(),A=new Date(u.getFullYear(),6,1).getTimezoneOffset();var C=new Date(u.getFullYear(),0,1).getTimezoneOffset();u=0|(A!=C&&u.getTimezoneOffset()==Math.min(C,A)),k()[m+32>>>2>>>0]=u}function a2(u){u>>>=0;var m=new Date(k()[u+20>>>2>>>0]+1900,k()[u+16>>>2>>>0],k()[u+12>>>2>>>0],k()[u+8>>>2>>>0],k()[u+4>>>2>>>0],k()[u>>>2>>>0],0),A=k()[u+32>>>2>>>0],C=m.getTimezoneOffset(),H=new Date(m.getFullYear(),6,1).getTimezoneOffset(),re=new Date(m.getFullYear(),0,1).getTimezoneOffset(),ge=Math.min(re,H);return 0>A?k()[u+32>>>2>>>0]=+(H!=re&&ge==C):0<A!=(ge==C)&&(H=Math.max(re,H),m.setTime(m.getTime()+6e4*((0<A?ge:H)-C))),k()[u+24>>>2>>>0]=m.getDay(),A=(Oo(m.getFullYear())?No:Do)[m.getMonth()]+m.getDate()-1|0,k()[u+28>>>2>>>0]=A,k()[u>>>2>>>0]=m.getSeconds(),k()[u+4>>>2>>>0]=m.getMinutes(),k()[u+8>>>2>>>0]=m.getHours(),k()[u+12>>>2>>>0]=m.getDate(),k()[u+16>>>2>>>0]=m.getMonth(),k()[u+20>>>2>>>0]=m.getYear(),u=m.getTime(),BigInt(isNaN(u)?-1:u/1e3)}function Po(u,m,A,C,H,re,ge){return o?Ve(16,1,u,m,A,C,H,re,ge):-52}function Vo(u,m,A,C,H,re){if(o)return Ve(17,1,u,m,A,C,H,re)}var Pa={},n2=()=>performance.timeOrigin+performance.now();function Lo(u,m){if(o)return Ve(18,1,u,m);if(Pa[u]&&(clearTimeout(Pa[u].id),delete Pa[u]),!m)return 0;var A=setTimeout(()=>{delete Pa[u],oi(()=>ru(u,performance.timeOrigin+performance.now()))},m);return Pa[u]={id:A,rc:m},0}function i2(u,m,A,C){u>>>=0,m>>>=0,A>>>=0,C>>>=0;var H=new Date().getFullYear(),re=new Date(H,0,1).getTimezoneOffset();H=new Date(H,6,1).getTimezoneOffset();var ge=Math.max(re,H);z()[u>>>2>>>0]=60*ge,k()[m>>>2>>>0]=+(re!=H),u=(m=xe=>{var Me=Math.abs(xe);return`UTC${0<=xe?"-":"+"}${String(Math.floor(Me/60)).padStart(2,"0")}${String(Me%60).padStart(2,"0")}`})(re),m=m(H),H<re?(Je(u,A,17),Je(m,C,17)):(Je(u,C,17),Je(m,A,17))}var s2=()=>Date.now(),o2=1;function u2(u,m,A){if(!(0<=u&&3>=u))return 28;if(u===0)u=Date.now();else{if(!o2)return 52;u=performance.timeOrigin+performance.now()}return v[A>>>0>>>3]=BigInt(Math.round(1e6*u)),0}var pi=[],qo=(u,m)=>{pi.length=0;for(var A;A=E()[u++>>>0];){var C=A!=105;m+=(C&=A!=112)&&m%8?4:0,pi.push(A==112?z()[m>>>2>>>0]:A==106?v[m>>>3]:A==105?k()[m>>>2>>>0]:le()[m>>>3>>>0]),m+=C?8:4}return pi};function l2(u,m,A){return u>>>=0,m=qo(m>>>0,A>>>0),B[u](...m)}function d2(u,m,A){return u>>>=0,m=qo(m>>>0,A>>>0),B[u](...m)}var p2=()=>{};function f2(u,m){return b(me(u>>>0,m>>>0))}var c2=()=>{throw Ce+=1,"unwind"};function h2(){return 4294901760}var _2=()=>navigator.hardwareConcurrency;function m2(){return ut("Cannot use emscripten_pc_get_function without -sUSE_OFFSET_CONVERTER"),0}function g2(u){u>>>=0;var m=E().length;if(u<=m||4294901760<u)return!1;for(var A=1;4>=A;A*=2){var C=m*(1+.2/A);C=Math.min(C,u+100663296);e:{C=(Math.min(4294901760,65536*Math.ceil(Math.max(u,C)/65536))-w.buffer.byteLength+65535)/65536|0;try{w.grow(C),ye();var H=1;break e}catch{}H=void 0}if(H)return!0}return!1}var bn=()=>(ut("Cannot use convertFrameToPC (needed by __builtin_return_address) without -sUSE_OFFSET_CONVERTER"),0),ga={},Ho=u=>{u.forEach(m=>{var A=bn();A&&(ga[A]=m)})};function b2(){var u=Error().stack.toString().split(`
`);return u[0]=="Error"&&u.shift(),Ho(u),ga.Mb=bn(),ga.dc=u,ga.Mb}function y2(u,m,A){if(u>>>=0,m>>>=0,ga.Mb==u)var C=ga.dc;else(C=Error().stack.toString().split(`
`))[0]=="Error"&&C.shift(),Ho(C);for(var H=3;C[H]&&bn()!=u;)++H;for(u=0;u<A&&C[u+H];++u)k()[m+4*u>>>2>>>0]=bn();return u}var fi,ci={},Uo=()=>{if(!fi){var u,m={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:(typeof navigator=="object"&&navigator.languages&&navigator.languages[0]||"C").replace("-","_")+".UTF-8",_:"./this.program"};for(u in ci)ci[u]===void 0?delete m[u]:m[u]=ci[u];var A=[];for(u in m)A.push(`${u}=${m[u]}`);fi=A}return fi};function Wo(u,m){if(o)return Ve(19,1,u,m);u>>>=0,m>>>=0;var A=0;return Uo().forEach((C,H)=>{var re=m+A;for(H=z()[u+4*H>>>2>>>0]=re,re=0;re<C.length;++re)F()[H++>>>0]=C.charCodeAt(re);F()[H>>>0]=0,A+=C.length+1}),0}function Go(u,m){if(o)return Ve(20,1,u,m);u>>>=0,m>>>=0;var A=Uo();z()[u>>>2>>>0]=A.length;var C=0;return A.forEach(H=>C+=H.length+1),z()[m>>>2>>>0]=C,0}function Fo(u){return o?Ve(21,1,u):52}function jo(u,m,A,C){return o?Ve(22,1,u,m,A,C):52}function Xo(u,m,A,C){return o?Ve(23,1,u,m,A,C):70}var w2=[null,[],[]];function Ko(u,m,A,C){if(o)return Ve(24,1,u,m,A,C);m>>>=0,A>>>=0,C>>>=0;for(var H=0,re=0;re<A;re++){var ge=z()[m>>>2>>>0],xe=z()[m+4>>>2>>>0];m+=8;for(var Me=0;Me<xe;Me++){var Ge=E()[ge+Me>>>0],nt=w2[u];Ge===0||Ge===10?((u===1?h:b)(Xe(nt)),nt.length=0):nt.push(Ge)}H+=xe}return z()[C>>>2>>>0]=H,0}o||(function(){for(var u=a.numThreads-1;u--;)j();je.unshift(()=>{Be++,(function(m){o?m():Promise.all(wt.map(ie)).then(m)})(()=>qe())})})();for(var Yo=Array(256),yn=0;256>yn;++yn)Yo[yn]=String.fromCharCode(yn);xt=Yo,It=a.BindingError=class extends Error{constructor(u){super(u),this.name="BindingError"}},a.InternalError=class extends Error{constructor(u){super(u),this.name="InternalError"}},dt.push(0,1,void 0,1,null,1,!0,1,!1,1),a.count_emval_handles=()=>dt.length/2-5-ca.length;var Ye,v2=[Le,Te,ue,We,de,we,De,ve,Ke,gt,Ee,et,at,$t,Ht,St,Po,Vo,Lo,Wo,Go,Fo,jo,Xo,Ko];(async function(){function u(C,H){return Ye=C.exports,Ye=(function(){var re=Ye,ge={};for(let[xe,Me]of Object.entries(re))ge[xe]=typeof Me=="function"?(...Ge)=>{_n.push(xe);try{return Me(...Ge)}finally{K||(_n.pop(),vr&&Nr===1&&_n.length===0&&(Nr=0,Ce+=1,hn(ou),typeof Fibers<"u"&&Fibers.sc()))}}:Me;return ge})(),Ye=(function(){var re=Ye,ge=Me=>Ge=>Me(Ge)>>>0,xe=Me=>()=>Me()>>>0;return(re=Object.assign({},re)).Ea=ge(re.Ea),re.gb=xe(re.gb),re.ib=ge(re.ib),re.ub=ge(re.ub),re.vb=xe(re.vb),re.__cxa_get_exception_ptr=ge(re.__cxa_get_exception_ptr),re})(),D.push(Ye.jb),d=H,qe(),Ye}Be++;var m=Ft();if(a.instantiateWasm)return new Promise(C=>{a.instantiateWasm(m,(H,re)=>{u(H,re),C(H.exports)})});if(o)return new Promise(C=>{ee=H=>{var re=new WebAssembly.Instance(H,Ft());C(u(re,H))}});ze??=a.locateFile?a.locateFile?a.locateFile("ort-wasm-simd-threaded.jsep.wasm",I):I+"ort-wasm-simd-threaded.jsep.wasm":new URL("ort-wasm-simd-threaded.jsep.wasm",import.meta.url).href;try{var A=await(async function(C){var H=ze;if(!X&&typeof WebAssembly.instantiateStreaming=="function"&&!J(H))try{var re=fetch(H,{credentials:"same-origin"});return await WebAssembly.instantiateStreaming(re,C)}catch(ge){b(`wasm streaming compile failed: ${ge}`),b("falling back to ArrayBuffer instantiation")}return(async function(ge,xe){try{var Me=await(async function(Ge){if(!X)try{var nt=await p(Ge);return new Uint8Array(nt)}catch{}if(Ge==ze&&X)Ge=new Uint8Array(X);else{if(!_)throw"both async and sync fetching of the wasm failed";Ge=_(Ge)}return Ge})(ge);return await WebAssembly.instantiate(Me,xe)}catch(Ge){b(`failed to asynchronously prepare wasm: ${Ge}`),ut(Ge)}})(H,C)})(m);return u(A.instance,A.module)}catch(C){return r(C),Promise.reject(C)}})();var Zo=u=>(Zo=Ye.Ea)(u),Qo=()=>(Qo=Ye.Fa)();a._OrtInit=(u,m)=>(a._OrtInit=Ye.Ga)(u,m),a._OrtGetLastError=(u,m)=>(a._OrtGetLastError=Ye.Ha)(u,m),a._OrtCreateSessionOptions=(u,m,A,C,H,re,ge,xe,Me,Ge)=>(a._OrtCreateSessionOptions=Ye.Ia)(u,m,A,C,H,re,ge,xe,Me,Ge),a._OrtAppendExecutionProvider=(u,m,A,C,H)=>(a._OrtAppendExecutionProvider=Ye.Ja)(u,m,A,C,H),a._OrtAddFreeDimensionOverride=(u,m,A)=>(a._OrtAddFreeDimensionOverride=Ye.Ka)(u,m,A),a._OrtAddSessionConfigEntry=(u,m,A)=>(a._OrtAddSessionConfigEntry=Ye.La)(u,m,A),a._OrtReleaseSessionOptions=u=>(a._OrtReleaseSessionOptions=Ye.Ma)(u),a._OrtCreateSession=(u,m,A)=>(a._OrtCreateSession=Ye.Na)(u,m,A),a._OrtReleaseSession=u=>(a._OrtReleaseSession=Ye.Oa)(u),a._OrtGetInputOutputCount=(u,m,A)=>(a._OrtGetInputOutputCount=Ye.Pa)(u,m,A),a._OrtGetInputOutputMetadata=(u,m,A,C)=>(a._OrtGetInputOutputMetadata=Ye.Qa)(u,m,A,C),a._OrtFree=u=>(a._OrtFree=Ye.Ra)(u),a._OrtCreateTensor=(u,m,A,C,H,re)=>(a._OrtCreateTensor=Ye.Sa)(u,m,A,C,H,re),a._OrtGetTensorData=(u,m,A,C,H)=>(a._OrtGetTensorData=Ye.Ta)(u,m,A,C,H),a._OrtReleaseTensor=u=>(a._OrtReleaseTensor=Ye.Ua)(u),a._OrtCreateRunOptions=(u,m,A,C)=>(a._OrtCreateRunOptions=Ye.Va)(u,m,A,C),a._OrtAddRunConfigEntry=(u,m,A)=>(a._OrtAddRunConfigEntry=Ye.Wa)(u,m,A),a._OrtReleaseRunOptions=u=>(a._OrtReleaseRunOptions=Ye.Xa)(u),a._OrtCreateBinding=u=>(a._OrtCreateBinding=Ye.Ya)(u),a._OrtBindInput=(u,m,A)=>(a._OrtBindInput=Ye.Za)(u,m,A),a._OrtBindOutput=(u,m,A,C)=>(a._OrtBindOutput=Ye._a)(u,m,A,C),a._OrtClearBoundOutputs=u=>(a._OrtClearBoundOutputs=Ye.$a)(u),a._OrtReleaseBinding=u=>(a._OrtReleaseBinding=Ye.ab)(u),a._OrtRunWithBinding=(u,m,A,C,H)=>(a._OrtRunWithBinding=Ye.bb)(u,m,A,C,H),a._OrtRun=(u,m,A,C,H,re,ge,xe)=>(a._OrtRun=Ye.cb)(u,m,A,C,H,re,ge,xe),a._OrtEndProfiling=u=>(a._OrtEndProfiling=Ye.db)(u),a._JsepOutput=(u,m,A)=>(a._JsepOutput=Ye.eb)(u,m,A),a._JsepGetNodeName=u=>(a._JsepGetNodeName=Ye.fb)(u);var wn=()=>(wn=Ye.gb)(),$r=a._free=u=>($r=a._free=Ye.hb)(u),vn=a._malloc=u=>(vn=a._malloc=Ye.ib)(u),hi=(u,m,A,C,H,re)=>(hi=Ye.lb)(u,m,A,C,H,re),Jo=()=>(Jo=Ye.mb)(),eu=(u,m,A,C,H)=>(eu=Ye.nb)(u,m,A,C,H),tu=u=>(tu=Ye.ob)(u),_i=u=>(_i=Ye.pb)(u),ru=(u,m)=>(ru=Ye.qb)(u,m),au=()=>(au=Ye.rb)(),nu=(u,m)=>(nu=Ye.sb)(u,m),$n=u=>($n=Ye.tb)(u),mi=u=>(mi=Ye.ub)(u),gi=()=>(gi=Ye.vb)(),iu=a.dynCall_ii=(u,m)=>(iu=a.dynCall_ii=Ye.wb)(u,m),su=u=>(su=Ye.xb)(u),ou=()=>(ou=Ye.yb)(),uu=u=>(uu=Ye.zb)(u),lu=()=>(lu=Ye.Ab)();return a.stackSave=()=>gi(),a.stackRestore=u=>$n(u),a.stackAlloc=u=>mi(u),a.setValue=function(u,m,A="i8"){switch(A.endsWith("*")&&(A="*"),A){case"i1":case"i8":F()[u>>>0]=m;break;case"i16":x()[u>>>1>>>0]=m;break;case"i32":k()[u>>>2>>>0]=m;break;case"i64":v[u>>>3]=BigInt(m);break;case"float":te()[u>>>2>>>0]=m;break;case"double":le()[u>>>3>>>0]=m;break;case"*":z()[u>>>2>>>0]=m;break;default:ut(`invalid type for setValue: ${A}`)}},a.getValue=function(u,m="i8"){switch(m.endsWith("*")&&(m="*"),m){case"i1":case"i8":return F()[u>>>0];case"i16":return x()[u>>>1>>>0];case"i32":return k()[u>>>2>>>0];case"i64":return v[u>>>3];case"float":return te()[u>>>2>>>0];case"double":return le()[u>>>3>>>0];case"*":return z()[u>>>2>>>0];default:ut(`invalid type for getValue: ${m}`)}},a.UTF8ToString=me,a.stringToUTF8=Je,a.lengthBytesUTF8=Oe,(function u(){if(0<Be)Ae=u;else if(o)t(a),Ie();else{for(;0<je.length;)je.shift()(a);0<Be?Ae=u:(a.calledRun=!0,K||(Ie(),t(a)))}})(),a.PTR_SIZE=4,n}),lp=Si,pu=globalThis.self?.name?.startsWith("em-pthread"),pu&&Si()}),ki,bs,fu,er,dp,Sn,cu,hu,Ti,_u,Ei,pp,Ii,fp,Ds=Se(()=>{"use strict";Ns(),ki=typeof location>"u"?void 0:location.origin,bs=import.meta.url>"file:"&&import.meta.url<"file;",fu=()=>{if(bs){let e=URL;return new URL(new e("ort.bundle.min.mjs",import.meta.url).href,ki).href}return import.meta.url},er=fu(),dp=()=>{if(er&&!er.startsWith("blob:"))return er.substring(0,er.lastIndexOf("/")+1)},Sn=(e,t)=>{try{let r=t??er;return(r?new URL(e,r):new URL(e)).origin===ki}catch{return!1}},cu=(e,t)=>{let r=t??er;try{return(r?new URL(e,r):new URL(e)).href}catch{return}},hu=(e,t)=>`${t??"./"}${e}`,Ti=async e=>{let t=await(await fetch(e,{credentials:"same-origin"})).blob();return URL.createObjectURL(t)},_u=async e=>(await import(e)).default,Ei=(H2(),tn(sp)).default,pp=async()=>{if(!er)throw new Error("Failed to load proxy worker: cannot determine the script source URL.");if(Sn(er))return[void 0,Ei()];let e=await Ti(er);return[e,Ei(e)]},Ii=(U2(),tn(up)).default,fp=async(e,t,r)=>{if(!e&&!t&&Ii&&er&&Sn(er))return[void 0,Ii];{let a="ort-wasm-simd-threaded.jsep.mjs",n=e??cu(a,t),i=r&&n&&!Sn(n,t),s=i?await Ti(n):n??hu(a,t);return[i?s:void 0,await _u(s)]}}}),Ai,kn,La,Bi,mu,gu,bu,Ps,vt,sa=Se(()=>{"use strict";Ds(),kn=!1,La=!1,Bi=!1,mu=()=>{if(typeof SharedArrayBuffer>"u")return!1;try{return typeof MessageChannel<"u"&&new MessageChannel().port1.postMessage(new SharedArrayBuffer(1)),WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,5,4,1,3,1,1,10,11,1,9,0,65,0,254,16,2,0,26,11]))}catch{return!1}},gu=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,30,1,28,0,65,0,253,15,253,12,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,253,186,1,26,11]))}catch{return!1}},bu=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,19,1,17,0,65,1,253,15,65,2,253,15,65,3,253,15,253,147,2,11]))}catch{return!1}},Ps=async e=>{if(kn)return Promise.resolve();if(La)throw new Error("multiple calls to 'initializeWebAssembly()' detected.");if(Bi)throw new Error("previous call to 'initializeWebAssembly()' failed.");La=!0;let t=e.initTimeout,r=e.numThreads;if(e.simd!==!1){if(e.simd==="relaxed"){if(!bu())throw new Error("Relaxed WebAssembly SIMD is not supported in the current environment.")}else if(!gu())throw new Error("WebAssembly SIMD is not supported in the current environment.")}let a=mu();r>1&&!a&&(typeof self<"u"&&!self.crossOriginIsolated&&console.warn("env.wasm.numThreads is set to "+r+", but this will not work unless you enable crossOriginIsolated mode. See https://web.dev/cross-origin-isolation-guide/ for more info."),console.warn("WebAssembly multi-threading is not supported in the current environment. Falling back to single-threading."),e.numThreads=r=1);let n=e.wasmPaths,i=typeof n=="string"?n:void 0,s=n?.mjs,o=s?.href??s,l=n?.wasm,c=l?.href??l,f=e.wasmBinary,[p,_]=await fp(o,i,r>1),S=!1,y=[];if(t>0&&y.push(new Promise(I=>{setTimeout(()=>{S=!0,I()},t)})),y.push(new Promise((I,M)=>{let g={numThreads:r};if(f)g.wasmBinary=f;else if(c||i)g.locateFile=h=>c??i+h;else if(o&&o.indexOf("blob:")!==0)g.locateFile=h=>new URL(h,o).href;else if(p){let h=dp();h&&(g.locateFile=b=>h+b)}_(g).then(h=>{La=!1,kn=!0,Ai=h,I(),p&&URL.revokeObjectURL(p)},h=>{La=!1,Bi=!0,M(h)})})),await Promise.race(y),S)throw new Error(`WebAssembly backend initializing failed due to timeout: ${t}ms`)},vt=()=>{if(kn&&Ai)return Ai;throw new Error("WebAssembly is not initialized yet.")}}),_r,Vn,mt,Vs=Se(()=>{"use strict";sa(),_r=(e,t)=>{let r=vt(),a=r.lengthBytesUTF8(e)+1,n=r._malloc(a);return r.stringToUTF8(e,n,a),t.push(n),n},Vn=(e,t,r,a)=>{if(typeof e=="object"&&e!==null){if(r.has(e))throw new Error("Circular reference in options");r.add(e)}Object.entries(e).forEach(([n,i])=>{let s=t?t+n:n;if(typeof i=="object")Vn(i,s+".",r,a);else if(typeof i=="string"||typeof i=="number")a(s,i.toString());else if(typeof i=="boolean")a(s,i?"1":"0");else throw new Error(`Can't handle extra config type: ${typeof i}`)})},mt=e=>{let t=vt(),r=t.stackSave();try{let a=t.PTR_SIZE,n=t.stackAlloc(2*a);t._OrtGetLastError(n,n+a);let i=Number(t.getValue(n,a===4?"i32":"i64")),s=t.getValue(n+a,"*"),o=s?t.UTF8ToString(s):"";throw new Error(`${e} ERROR_CODE: ${i}, ERROR_MESSAGE: ${o}`)}finally{t.stackRestore(r)}}}),cp,W2=Se(()=>{"use strict";sa(),Vs(),cp=e=>{let t=vt(),r=0,a=[],n=e||{};try{if(e?.logSeverityLevel===void 0)n.logSeverityLevel=2;else if(typeof e.logSeverityLevel!="number"||!Number.isInteger(e.logSeverityLevel)||e.logSeverityLevel<0||e.logSeverityLevel>4)throw new Error(`log serverity level is not valid: ${e.logSeverityLevel}`);if(e?.logVerbosityLevel===void 0)n.logVerbosityLevel=0;else if(typeof e.logVerbosityLevel!="number"||!Number.isInteger(e.logVerbosityLevel))throw new Error(`log verbosity level is not valid: ${e.logVerbosityLevel}`);e?.terminate===void 0&&(n.terminate=!1);let i=0;return e?.tag!==void 0&&(i=_r(e.tag,a)),r=t._OrtCreateRunOptions(n.logSeverityLevel,n.logVerbosityLevel,!!n.terminate,i),r===0&&mt("Can't create run options."),e?.extra!==void 0&&Vn(e.extra,"",new WeakSet,(s,o)=>{let l=_r(s,a),c=_r(o,a);t._OrtAddRunConfigEntry(r,l,c)!==0&&mt(`Can't set a run config entry: ${s} - ${o}.`)}),[r,a]}catch(i){throw r!==0&&t._OrtReleaseRunOptions(r),a.forEach(s=>t._free(s)),i}}}),yu,wu,vu,qa,$u,hp,G2=Se(()=>{"use strict";sa(),Vs(),yu=e=>{switch(e){case"disabled":return 0;case"basic":return 1;case"extended":return 2;case"all":return 99;default:throw new Error(`unsupported graph optimization level: ${e}`)}},wu=e=>{switch(e){case"sequential":return 0;case"parallel":return 1;default:throw new Error(`unsupported execution mode: ${e}`)}},vu=e=>{e.extra||(e.extra={}),e.extra.session||(e.extra.session={});let t=e.extra.session;t.use_ort_model_bytes_directly||(t.use_ort_model_bytes_directly="1"),e.executionProviders&&e.executionProviders.some(r=>(typeof r=="string"?r:r.name)==="webgpu")&&(e.enableMemPattern=!1)},qa=(e,t,r,a)=>{let n=_r(t,a),i=_r(r,a);vt()._OrtAddSessionConfigEntry(e,n,i)!==0&&mt(`Can't set a session config entry: ${t} - ${r}.`)},$u=async(e,t,r)=>{for(let a of t){let n=typeof a=="string"?a:a.name,i=[];switch(n){case"webnn":if(n="WEBNN",typeof a!="string"){let f=a?.deviceType;f&&qa(e,"deviceType",f,r)}break;case"webgpu":if(n="JS",typeof a!="string"){let f=a;if(f?.preferredLayout){if(f.preferredLayout!=="NCHW"&&f.preferredLayout!=="NHWC")throw new Error(`preferredLayout must be either 'NCHW' or 'NHWC': ${f.preferredLayout}`);qa(e,"preferredLayout",f.preferredLayout,r)}}break;case"wasm":case"cpu":continue;default:throw new Error(`not supported execution provider: ${n}`)}let s=_r(n,r),o=i.length,l=0,c=0;if(o>0){l=vt()._malloc(o*vt().PTR_SIZE),r.push(l),c=vt()._malloc(o*vt().PTR_SIZE),r.push(c);for(let f=0;f<o;f++)vt().setValue(l+f*vt().PTR_SIZE,i[f][0],"*"),vt().setValue(c+f*vt().PTR_SIZE,i[f][1],"*")}await vt()._OrtAppendExecutionProvider(e,s,l,c,o)!==0&&mt(`Can't append execution provider: ${n}.`)}},hp=async e=>{let t=vt(),r=0,a=[],n=e||{};vu(n);try{let i=yu(n.graphOptimizationLevel??"all"),s=wu(n.executionMode??"sequential"),o=typeof n.logId=="string"?_r(n.logId,a):0,l=n.logSeverityLevel??2;if(!Number.isInteger(l)||l<0||l>4)throw new Error(`log serverity level is not valid: ${l}`);let c=n.logVerbosityLevel??0;if(!Number.isInteger(c)||c<0||c>4)throw new Error(`log verbosity level is not valid: ${c}`);let f=typeof n.optimizedModelFilePath=="string"?_r(n.optimizedModelFilePath,a):0;if(r=t._OrtCreateSessionOptions(i,!!n.enableCpuMemArena,!!n.enableMemPattern,s,!!n.enableProfiling,0,o,l,c,f),r===0&&mt("Can't create session options."),n.executionProviders&&await $u(r,n.executionProviders,a),n.enableGraphCapture!==void 0){if(typeof n.enableGraphCapture!="boolean")throw new Error(`enableGraphCapture must be a boolean value: ${n.enableGraphCapture}`);qa(r,"enableGraphCapture",n.enableGraphCapture.toString(),a)}if(n.freeDimensionOverrides)for(let[p,_]of Object.entries(n.freeDimensionOverrides)){if(typeof p!="string")throw new Error(`free dimension override name must be a string: ${p}`);if(typeof _!="number"||!Number.isInteger(_)||_<0)throw new Error(`free dimension override value must be a non-negative integer: ${_}`);let S=_r(p,a);t._OrtAddFreeDimensionOverride(r,S,_)!==0&&mt(`Can't set a free dimension override: ${p} - ${_}.`)}return n.extra!==void 0&&Vn(n.extra,"",new WeakSet,(p,_)=>{qa(r,p,_,a)}),[r,a]}catch(i){throw r!==0&&t._OrtReleaseSessionOptions(r)!==0&&mt("Can't release session options."),a.forEach(s=>t._free(s)),i}}}),ta,Rr,ra,jn,Ln,Ls,qs,ys,Qe=Se(()=>{"use strict";ta=e=>{switch(e){case"int8":return 3;case"uint8":return 2;case"bool":return 9;case"int16":return 5;case"uint16":return 4;case"int32":return 6;case"uint32":return 12;case"float16":return 10;case"float32":return 1;case"float64":return 11;case"string":return 8;case"int64":return 7;case"uint64":return 13;case"int4":return 22;case"uint4":return 21;default:throw new Error(`unsupported data type: ${e}`)}},Rr=e=>{switch(e){case 3:return"int8";case 2:return"uint8";case 9:return"bool";case 5:return"int16";case 4:return"uint16";case 6:return"int32";case 12:return"uint32";case 10:return"float16";case 1:return"float32";case 11:return"float64";case 8:return"string";case 7:return"int64";case 13:return"uint64";case 22:return"int4";case 21:return"uint4";default:throw new Error(`unsupported data type: ${e}`)}},ra=(e,t)=>{let r=[-1,4,1,1,2,2,4,8,-1,1,2,8,4,8,-1,-1,-1,-1,-1,-1,-1,.5,.5][e],a=typeof t=="number"?t:t.reduce((n,i)=>n*i,1);return r>0?Math.ceil(a*r):void 0},jn=e=>{switch(e){case"float16":return typeof Float16Array<"u"&&Float16Array.from?Float16Array:Uint16Array;case"float32":return Float32Array;case"uint8":return Uint8Array;case"int8":return Int8Array;case"uint16":return Uint16Array;case"int16":return Int16Array;case"int32":return Int32Array;case"bool":return Uint8Array;case"float64":return Float64Array;case"uint32":return Uint32Array;case"int64":return BigInt64Array;case"uint64":return BigUint64Array;default:throw new Error(`unsupported type: ${e}`)}},Ln=e=>{switch(e){case"verbose":return 0;case"info":return 1;case"warning":return 2;case"error":return 3;case"fatal":return 4;default:throw new Error(`unsupported logging level: ${e}`)}},Ls=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",qs=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint64"||e==="int8"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",ys=e=>{switch(e){case"none":return 0;case"cpu":return 1;case"cpu-pinned":return 2;case"texture":return 3;case"gpu-buffer":return 4;case"ml-tensor":return 5;default:throw new Error(`unsupported data location: ${e}`)}}}),Hs,_p=Se(()=>{"use strict";Ns(),Hs=async e=>{if(typeof e=="string"){let t=await fetch(e);if(!t.ok)throw new Error(`failed to load external data file: ${e}`);let r=t.headers.get("Content-Length"),a=r?parseInt(r,10):0;if(a<1073741824)return new Uint8Array(await t.arrayBuffer());{if(!t.body)throw new Error(`failed to load external data file: ${e}, no response body.`);let n=t.body.getReader(),i;try{i=new ArrayBuffer(a)}catch(o){if(o instanceof RangeError){let l=Math.ceil(a/65536);i=new WebAssembly.Memory({initial:l,maximum:l}).buffer}else throw o}let s=0;for(;;){let{done:o,value:l}=await n.read();if(o)break;let c=l.byteLength;new Uint8Array(i,s,c).set(l),s+=c}return new Uint8Array(i,0,a)}}else return e instanceof Blob?new Uint8Array(await e.arrayBuffer()):e instanceof Uint8Array?e:new Uint8Array(e)}}),xu,Su,ku,Tu,Us,Eu,ot,Mr=Se(()=>{"use strict";Qe(),xu=["V","I","W","E","F"],Su=(e,t)=>{console.log(`[${xu[e]},${new Date().toISOString()}]${t}`)},Us=(e,t)=>{ku=e,Tu=t},Eu=(e,t)=>{let r=Ln(e),a=Ln(ku);r>=a&&Su(r,typeof t=="function"?t():t)},ot=(...e)=>{Tu&&Eu(...e)}}),Iu,$a,pe,qn,mp,gp,bp,tt=Se(()=>{"use strict";Iu=class{static calcMatMulShape(e,t){return e[1]!==t[0]?void 0:[e[0],t[1]]}},$a=class{static calcShape(e,t,r=!1){let a=e.length,n=t.length;if(a===0)return t;if(n===0)return e;let i=Math.max(e.length,t.length),s=new Array(i);if(r){if(a<2||n<2)return;let o=Iu.calcMatMulShape([e[a-2],e[a-1]],[t[n-2],t[n-1]]);if(o===void 0)return;[s[i-2],s[i-1]]=o}for(let o=r?3:1;o<=i;o++){let l=a-o<0?1:e[a-o],c=n-o<0?1:t[n-o];if(l!==c&&l>1&&c>1)return;let f=Math.max(l,c);if(l&&c)s[i-o]=Math.max(l,c);else{if(f>1)return;s[i-o]=0}}return s}static isValidBroadcast(e,t){let r=e.length,a=t.length;if(r>a)return!1;for(let n=1;n<=r;n++)if(e[r-n]!==1&&e[r-n]!==t[a-n])return!1;return!0}},pe=class Nn{static size(t){return Nn.getSizeFromDimensionRange(t,0,t.length)}static convertShape(t,r=4){let a=t.length;if(a===0)return[];let n=new Array(a),i=a-1;for(;i>=0;){if(t[i]%r===0){n[i]=t[i]/r;break}if(r%t[i]!==0)throw new Error("cannot convert shape");n[i]=1,r/=t[i],i--}for(i--;i>=0;i--)n[i]=t[i];return n}static sizeFromDimension(t,r){if(r<0||r>t.length)throw new Error(`invalid dimension of ${r} for sizeFromDimension as Tensor has ${t.length} dimensions.`);return Nn.getSizeFromDimensionRange(t,r,t.length)}static sizeToDimension(t,r){if(r<0||r>t.length)throw new Error(`invalid dimension of ${r} for sizeToDimension as Tensor has ${t.length} dimensions.`);return Nn.getSizeFromDimensionRange(t,0,r)}static getSizeFromDimensionRange(t,r,a){let n=1;for(let i=r;i<a;i++){if(t[i]<0)throw new Error("cannot get valid size from specified dimension range. Most likely the range contains negative values in them.");n*=Number(t[i])}return n}static computeStrides(t){let r=t.length;if(r===0)return[];if(r===1)return[1];let a=new Array(r);a[r-1]=1,a[r-2]=t[r-1];for(let n=r-3;n>=0;--n)a[n]=a[n+1]*t[n+1];return a}static normalizeAxis(t,r){if(t<-r&&t>=r)throw new Error("unsupported axis for this operation.");return t<0?t+r:t}static normalizeAxes(t,r){return t.map(a=>this.normalizeAxis(a,r??t.length))}static sortBasedOnPerm(t,r){return r?r.map(a=>t[a]):t.slice().reverse()}static padShape(t,r){let a=t.length;return t.map((n,i)=>n+r[i]+r[i+a])}static areEqual(t,r){return t.length!==r.length?!1:t.every((a,n)=>a===r[n])}},qn=class Za{static adjustPoolAttributes(t,r,a,n,i,s){if(!t&&a.length!==r.length-2)throw new Error("length of specified kernel shapes should be 2 less than length of input dimensions");if(t)for(let o=0;o<r.length-2;o++)o>=a.length?a.push(r[o+2]):a[o]=r[o+2];for(let o=0;o<a.length;o++)if(o<n.length){if(n[o]<0)throw new Error("strides should be greater than or equal to 1")}else n.push(1);for(let o=0;o<a.length;o++)if(o<i.length){if(i[o]<0)throw new Error("dilations should be greater than or equal to 1")}else i.push(1);for(let o=0;o<a.length*2;o++)if(o<s.length){if(s[o]<0)throw new Error("pad should be greater than or equal to 1")}else s.push(0);for(let o=0;o<a.length;o++){if(a[o]<=0)throw new Error("kernel shapes need to be greater than 0");if(s[o]>=a[o]||s[o+a.length]>=a[o])throw new Error("pads should be smaller than kernel")}}static adjustPadsBasedOnAutoPad(t,r,a,n,i,s,o){if(o){if(i.length!==2*(t.length-2))throw new Error("length of pads should be twice the length of data dimensions");if(r.length!==t.length-2)throw new Error("length of strides should be the length of data dimensions");if(n.length!==t.length-2)throw new Error("length of kernel shapes should be the length of data dimensions");for(let l=0;l<t.length-2;l++)Za.adjustPadAndReturnShape(t[l+(s?1:2)],r[l],a[l],n[l],i,l,l+t.length-2,o)}}static computePoolOutputShape(t,r,a,n,i,s,o){if(r.length<=0)throw new Error("input shape must be of size greater than 0");let l=[r[0],r[1]];return Za.computeShapeHelper(t,r,l,a,n,i,s,o),l}static computeConvOutputShape(t,r,a,n,i,s,o){if(t.length<=0||r.length<=0)throw new Error("invalid input tensor dims or invalid filter tensor dims");let l=[t[0],r[0]];return Za.computeShapeHelper(!1,t,l,a,n,i,s,o),l}static computeShapeHelper(t,r,a,n,i,s,o,l){if(t)for(let c=0;c<r.length-2;c++)a.push(1);else for(let c=0;c<r.length-2;c++)a.push(Za.adjustPadAndReturnShape(r[c+2],n[c],i[c],s[c],o,c,c+r.length-2,l))}static adjustPadAndReturnShape(t,r,a,n,i,s,o,l){let c=a*(n-1)+1;if(l&&l!=="NOTSET")switch(l){case"VALID":return i[s]=0,i[o]=0,Math.floor((t-c)/r+1);case"SAME_LOWER":case"SAME_UPPER":if(a!==1)throw new Error("Dilation not supported for SAME_UPPER or SAME_LOWER");{let f=((t+r-1)/r-1)*r+n-t;return i[s]=Math.floor(l==="SAME_LOWER"?(f+1)/2:f/2),i[o]=f-i[s],Math.floor((t+f-n)/r+1)}default:throw new Error("Unsupported AutoPad type")}else return Math.floor((t+i[s]+i[o]-c)/r+1)}},mp=class{static getShapeOfGemmResult(e,t,r,a,n){if(e.length!==2||r.length!==2)throw new Error("shape need to be of size 2");let i,s,o;t?(i=e[1],s=e[0]):(i=e[0],s=e[1]);let l=-1;if(a?(o=r[0],l=1):(o=r[1],l=0),r[l]!==s)throw new Error("dimension mismatch");if(i<=0||o<=0||s<=0)throw new Error("invalid shape specified");if(n&&!$a.isValidBroadcast(n,[i,o]))throw new Error("gemm: invalid bias shape for broadcast");return[i,o,s]}},gp=-34028234663852886e22,bp=34028234663852886e22}),Ws,yp=Se(()=>{"use strict";Qe(),Ws=(e,t)=>new(jn(t))(e)}),Ri,ws,Mi,Au,Ci,Bu,zi,Oi,Ni,Ru,wp,F2=Se(()=>{"use strict";Qe(),Mr(),Ri=new Map([["float32",32],["float16",16],["int32",32],["uint32",32],["int64",64],["uint64",64],["int8",8],["uint8",8],["int4",4],["uint4",4]]),ws=(e,t)=>{if(t==="int32")return e;let r=Ri.get(t);if(!r)throw new Error(`WebNN backend does not support data type: ${t}`);let a=r/8;if(e.byteLength%a!==0)throw new Error(`Invalid Uint8Array length - must be a multiple of ${a}.`);let n=e.byteLength/a,i=new(jn(t))(e.buffer,e.byteOffset,n);switch(t){case"int64":case"uint64":{let s=new Int32Array(n);for(let o=0;o<n;o++){let l=i[o];if(l>2147483647n||l<-2147483648n)throw new Error("Can not convert int64 data to int32 - value out of range.");s[o]=Number(l)}return new Uint8Array(s.buffer)}case"int8":case"uint8":case"uint32":{if(t==="uint32"&&i.some(o=>o>2147483647))throw new Error("Can not convert uint32 data to int32 - value out of range.");let s=Int32Array.from(i,Number);return new Uint8Array(s.buffer)}default:throw new Error(`Unsupported data conversion from ${t} to 'int32'`)}},Mi=(e,t)=>{if(t==="int32")return e;if(e.byteLength%4!==0)throw new Error("Invalid Uint8Array length - must be a multiple of 4 (int32).");let r=e.byteLength/4,a=new Int32Array(e.buffer,e.byteOffset,r);switch(t){case"int64":{let n=BigInt64Array.from(a,BigInt);return new Uint8Array(n.buffer)}case"uint64":{if(a.some(i=>i<0))throw new Error("Can not convert int32 data to uin64 - negative value found.");let n=BigUint64Array.from(a,BigInt);return new Uint8Array(n.buffer)}case"int8":{if(a.some(i=>i<-128||i>127))throw new Error("Can not convert int32 data to int8 - value out of range.");let n=Int8Array.from(a,Number);return new Uint8Array(n.buffer)}case"uint8":{if(a.some(n=>n<0||n>255))throw new Error("Can not convert int32 data to uint8 - value out of range.");return Uint8Array.from(a,Number)}case"uint32":{if(a.some(i=>i<0))throw new Error("Can not convert int32 data to uint32 - negative value found.");let n=Uint32Array.from(a,Number);return new Uint8Array(n.buffer)}default:throw new Error(`Unsupported data conversion from 'int32' to ${t}`)}},Au=1,Ci=()=>Au++,Bu=new Map([["int8","int32"],["uint8","int32"],["uint32","int32"],["int64","int32"]]),zi=(e,t)=>{let r=Ri.get(e);if(!r)throw new Error(`WebNN backend does not support data type: ${e}`);return t.length>0?Math.ceil(t.reduce((a,n)=>a*n)*r/8):0},Oi=class{constructor(e){this.isDataConverted=!1;let{sessionId:t,context:r,tensor:a,dataType:n,shape:i,fallbackDataType:s}=e;this.sessionId=t,this.mlContext=r,this.mlTensor=a,this.dataType=n,this.tensorShape=i,this.fallbackDataType=s}get tensor(){return this.mlTensor}get type(){return this.dataType}get fallbackType(){return this.fallbackDataType}get shape(){return this.tensorShape}get byteLength(){return zi(this.dataType,this.tensorShape)}destroy(){ot("verbose",()=>"[WebNN] TensorWrapper.destroy"),this.mlTensor.destroy()}write(e){this.mlContext.writeTensor(this.mlTensor,e)}async read(e){if(this.fallbackDataType){let t=await this.mlContext.readTensor(this.mlTensor),r=Mi(new Uint8Array(t),this.dataType);if(e){(e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer,e.byteOffset,e.byteLength)).set(r);return}else return r.buffer}else return e?this.mlContext.readTensor(this.mlTensor,e):this.mlContext.readTensor(this.mlTensor)}canReuseTensor(e,t,r){return this.mlContext===e&&this.dataType===t&&this.tensorShape.length===r.length&&this.tensorShape.every((a,n)=>a===r[n])}setIsDataConverted(e){this.isDataConverted=e}},Ni=class{constructor(e,t){this.tensorManager=e,this.wrapper=t}get tensorWrapper(){return this.wrapper}releaseTensor(){this.tensorWrapper&&(this.tensorManager.releaseTensor(this.tensorWrapper),this.wrapper=void 0)}async ensureTensor(e,t,r,a){let n=this.tensorManager.getMLContext(e),i;if(!n.opSupportLimits().input.dataTypes.includes(t)){if(i=Bu.get(t),!i||!n.opSupportLimits().input.dataTypes.includes(i))throw new Error(`WebNN backend does not support data type: ${t}`);ot("verbose",()=>`[WebNN] TensorIdTracker.ensureTensor: fallback dataType from ${t} to ${i}`)}if(this.wrapper){if(this.wrapper.canReuseTensor(n,t,r))return this.wrapper.tensor;if(a){if(this.wrapper.byteLength!==zi(t,r))throw new Error("Unable to copy data to tensor with different size.");this.activeUpload=new Uint8Array(await this.wrapper.read())}this.tensorManager.releaseTensor(this.wrapper)}let s=typeof MLTensorUsage>"u"?void 0:MLTensorUsage.READ|MLTensorUsage.WRITE;return this.wrapper=await this.tensorManager.getCachedTensor(e,t,r,s,!0,!0,i),a&&this.activeUpload&&(this.wrapper.write(this.activeUpload),this.activeUpload=void 0),this.wrapper.tensor}upload(e){let t=e;if(this.wrapper){if(this.wrapper.fallbackType)if(this.wrapper.fallbackType==="int32")t=ws(e,this.wrapper.type),this.wrapper.setIsDataConverted(!0);else throw new Error(`Unsupported fallback data type: ${this.wrapper.fallbackType}`);if(e.byteLength===this.wrapper.byteLength){this.wrapper.write(t);return}else ot("verbose",()=>"Data size does not match tensor size. Releasing tensor."),this.releaseTensor()}this.activeUpload?this.activeUpload.set(t):this.activeUpload=new Uint8Array(t)}async download(e){if(this.activeUpload){let t=this.wrapper?.isDataConverted?Mi(this.activeUpload,this.wrapper?.type):this.activeUpload;if(e){e instanceof ArrayBuffer?new Uint8Array(e).set(t):new Uint8Array(e.buffer,e.byteOffset,e.byteLength).set(t);return}else return t.buffer}if(!this.wrapper)throw new Error("Tensor has not been created.");return e?this.wrapper.read(e):this.wrapper.read()}},Ru=class{constructor(e){this.backend=e,this.tensorTrackersById=new Map,this.freeTensors=[],this.externalTensors=new Set}getMLContext(e){let t=this.backend.getMLContext(e);if(!t)throw new Error("MLContext not found for session.");return t}reserveTensorId(){let e=Ci();return this.tensorTrackersById.set(e,new Ni(this)),e}releaseTensorId(e){let t=this.tensorTrackersById.get(e);t&&(this.tensorTrackersById.delete(e),t.tensorWrapper&&this.releaseTensor(t.tensorWrapper))}async ensureTensor(e,t,r,a,n){ot("verbose",()=>`[WebNN] TensorManager.ensureTensor {tensorId: ${t}, dataType: ${r}, shape: ${a}, copyOld: ${n}}`);let i=this.tensorTrackersById.get(t);if(!i)throw new Error("Tensor not found.");return i.ensureTensor(e,r,a,n)}upload(e,t){let r=this.tensorTrackersById.get(e);if(!r)throw new Error("Tensor not found.");r.upload(t)}async download(e,t){ot("verbose",()=>`[WebNN] TensorManager.download {tensorId: ${e}, dstBuffer: ${t?.byteLength}}`);let r=this.tensorTrackersById.get(e);if(!r)throw new Error("Tensor not found.");return r.download(t)}releaseTensorsForSession(e){for(let t of this.freeTensors)t.sessionId===e&&t.destroy();this.freeTensors=this.freeTensors.filter(t=>t.sessionId!==e)}registerTensor(e,t,r,a){let n=this.getMLContext(e),i=Ci(),s=new Oi({sessionId:e,context:n,tensor:t,dataType:r,shape:a});return this.tensorTrackersById.set(i,new Ni(this,s)),this.externalTensors.add(s),i}async getCachedTensor(e,t,r,a,n,i,s){let o=this.getMLContext(e);for(let[c,f]of this.freeTensors.entries())if(f.canReuseTensor(o,t,r)){ot("verbose",()=>`[WebNN] Reusing tensor {dataType: ${t}, ${s?`fallbackDataType: ${s},`:""} shape: ${r}`);let p=this.freeTensors.splice(c,1)[0];return p.sessionId=e,p}ot("verbose",()=>`[WebNN] MLContext.createTensor {dataType: ${t}, ${s?`fallbackDataType: ${s},`:""} shape: ${r}}`);let l=await o.createTensor({dataType:s??t,shape:r,dimensions:r,usage:a,writable:n,readable:i});return new Oi({sessionId:e,context:o,tensor:l,dataType:t,shape:r,fallbackDataType:s})}releaseTensor(e){this.externalTensors.has(e)&&this.externalTensors.delete(e),this.freeTensors.push(e)}},wp=(...e)=>new Ru(...e)}),Ha,Mu,vp,j2=Se(()=>{"use strict";Qe(),sa(),yp(),F2(),Mr(),Ha=new Map([[1,"float32"],[10,"float16"],[6,"int32"],[12,"uint32"],[7,"int64"],[13,"uint64"],[22,"int4"],[21,"uint4"],[3,"int8"],[2,"uint8"],[9,"uint8"]]),Mu=(e,t)=>{if(e===t)return!0;if(e===void 0||t===void 0)return!1;let r=Object.keys(e).sort(),a=Object.keys(t).sort();return r.length===a.length&&r.every((n,i)=>n===a[i]&&e[n]===t[n])},vp=class{constructor(e){this.tensorManager=wp(this),this.mlContextBySessionId=new Map,this.sessionIdsByMLContext=new Map,this.mlContextCache=[],this.sessionGraphInputs=new Map,this.sessionGraphOutputs=new Map,this.temporaryGraphInputs=[],this.temporaryGraphOutputs=[],this.temporarySessionTensorIds=new Map,Us(e.logLevel,!!e.debug)}get currentSessionId(){if(this.activeSessionId===void 0)throw new Error("No active session");return this.activeSessionId}onRunStart(e){ot("verbose",()=>`[WebNN] onRunStart {sessionId: ${e}}`),this.activeSessionId=e}onRunEnd(e){ot("verbose",()=>`[WebNN] onRunEnd {sessionId: ${e}}`);let t=this.temporarySessionTensorIds.get(e);if(t){for(let r of t)ot("verbose",()=>`[WebNN] releasing temporary tensor {tensorId: ${r}}`),this.tensorManager.releaseTensorId(r);this.temporarySessionTensorIds.delete(e),this.activeSessionId=void 0}}async createMLContext(e){if(e instanceof GPUDevice){let r=this.mlContextCache.findIndex(a=>a.gpuDevice===e);if(r!==-1)return this.mlContextCache[r].mlContext;{let a=await navigator.ml.createContext(e);return this.mlContextCache.push({gpuDevice:e,mlContext:a}),a}}else if(e===void 0){let r=this.mlContextCache.findIndex(a=>a.options===void 0&&a.gpuDevice===void 0);if(r!==-1)return this.mlContextCache[r].mlContext;{let a=await navigator.ml.createContext();return this.mlContextCache.push({mlContext:a}),a}}let t=this.mlContextCache.findIndex(r=>Mu(r.options,e));if(t!==-1)return this.mlContextCache[t].mlContext;{let r=await navigator.ml.createContext(e);return this.mlContextCache.push({options:e,mlContext:r}),r}}registerMLContext(e,t){this.mlContextBySessionId.set(e,t);let r=this.sessionIdsByMLContext.get(t);r||(r=new Set,this.sessionIdsByMLContext.set(t,r)),r.add(e),this.temporaryGraphInputs.length>0&&(this.sessionGraphInputs.set(e,this.temporaryGraphInputs),this.temporaryGraphInputs=[]),this.temporaryGraphOutputs.length>0&&(this.sessionGraphOutputs.set(e,this.temporaryGraphOutputs),this.temporaryGraphOutputs=[])}onReleaseSession(e){this.sessionGraphInputs.delete(e),this.sessionGraphOutputs.delete(e);let t=this.mlContextBySessionId.get(e);if(!t)return;this.tensorManager.releaseTensorsForSession(e),this.mlContextBySessionId.delete(e);let r=this.sessionIdsByMLContext.get(t);if(r.delete(e),r.size===0){this.sessionIdsByMLContext.delete(t);let a=this.mlContextCache.findIndex(n=>n.mlContext===t);a!==-1&&this.mlContextCache.splice(a,1)}}getMLContext(e){return this.mlContextBySessionId.get(e)}reserveTensorId(){return this.tensorManager.reserveTensorId()}releaseTensorId(e){ot("verbose",()=>`[WebNN] releaseTensorId {tensorId: ${e}}`),this.tensorManager.releaseTensorId(e)}async ensureTensor(e,t,r,a,n){let i=Ha.get(r);if(!i)throw new Error(`Unsupported ONNX data type: ${r}`);return this.tensorManager.ensureTensor(e??this.currentSessionId,t,i,a,n)}async createTemporaryTensor(e,t,r){ot("verbose",()=>`[WebNN] createTemporaryTensor {onnxDataType: ${t}, shape: ${r}}`);let a=Ha.get(t);if(!a)throw new Error(`Unsupported ONNX data type: ${t}`);let n=this.tensorManager.reserveTensorId();await this.tensorManager.ensureTensor(e,n,a,r,!1);let i=this.temporarySessionTensorIds.get(e);return i?i.push(n):this.temporarySessionTensorIds.set(e,[n]),n}uploadTensor(e,t){if(!vt().shouldTransferToMLTensor)throw new Error("Trying to upload to a MLTensor while shouldTransferToMLTensor is false");ot("verbose",()=>`[WebNN] uploadTensor {tensorId: ${e}, data: ${t.byteLength}}`),this.tensorManager.upload(e,t)}async downloadTensor(e,t){return this.tensorManager.download(e,t)}createMLTensorDownloader(e,t){return async()=>{let r=await this.tensorManager.download(e);return Ws(r,t)}}registerMLTensor(e,t,r,a){let n=Ha.get(r);if(!n)throw new Error(`Unsupported ONNX data type: ${r}`);let i=this.tensorManager.registerTensor(e,t,n,a);return ot("verbose",()=>`[WebNN] registerMLTensor {tensor: ${t}, dataType: ${n}, dimensions: ${a}} -> {tensorId: ${i}}`),i}registerMLConstant(e,t,r,a,n,i,s=!1){if(!i)throw new Error("External mounted files are not available.");let o=e;e.startsWith("./")&&(o=e.substring(2));let l=i.get(o);if(!l)throw new Error(`File with name ${o} not found in preloaded files.`);if(t+r>l.byteLength)throw new Error("Out of bounds: data offset and length exceed the external file data size.");let c=l.slice(t,t+r).buffer,f;switch(n.dataType){case"float32":f=new Float32Array(c);break;case"float16":f=typeof Float16Array<"u"&&Float16Array.from?new Float16Array(c):new Uint16Array(c);break;case"int32":f=new Int32Array(c);break;case"uint32":f=new Uint32Array(c);break;case"int64":if(s){let p=ws(new Uint8Array(c),"int64");f=new Int32Array(p.buffer),n.dataType="int32"}else f=new BigInt64Array(c);break;case"uint64":f=new BigUint64Array(c);break;case"int8":f=new Int8Array(c);break;case"int4":case"uint4":case"uint8":f=new Uint8Array(c);break;default:throw new Error(`Unsupported data type: ${n.dataType} in creating WebNN Constant from external data.`)}return ot("verbose",()=>`[WebNN] registerMLConstant {dataType: ${n.dataType}, shape: ${n.shape}}} ${s?"(Note: it was int64 data type and registered to int32 as workaround)":""}`),a.constant(n,f)}registerGraphInput(e){this.temporaryGraphInputs.push(e)}registerGraphOutput(e){this.temporaryGraphOutputs.push(e)}isGraphInput(e,t){let r=this.sessionGraphInputs.get(e);return r?r.includes(t):!1}isGraphOutput(e,t){let r=this.sessionGraphOutputs.get(e);return r?r.includes(t):!1}isGraphInputOutputTypeSupported(e,t,r=!0){let a=this.mlContextBySessionId.get(e),n=Ha.get(ta(t));return typeof n>"u"?!1:r?!!a?.opSupportLimits().input.dataTypes.includes(n):!!a?.opSupportLimits().output.dataTypes.includes(n)}flush(){}}}),Gs=Se(()=>{"use strict"}),Di,Tn,En,Cu,zu,Pi,vs,Ou,$p,X2=Se(()=>{"use strict";Mr(),Gs(),Di=new Map([[64,250],[128,200],[256,200],[512,200],[2048,230],[4096,200],[8192,50],[16384,50],[32768,50],[65536,50],[131072,50],[262144,50],[524288,50],[1048576,50],[2097152,30],[4194304,20],[8388608,10],[12582912,10],[16777216,10],[26214400,15],[33554432,22],[44236800,2],[58982400,6],[67108864,6],[134217728,6],[167772160,6]]),Tn=[],En=e=>Math.ceil(Number(e)/16)*16,Cu=e=>{for(let t=0;t<Tn.length;t++){let r=Tn[t];if(e<=r)return r}return Math.ceil(e/16)*16},zu=1,Pi=()=>zu++,vs=async(e,t,r,a)=>{let n=En(r),i=e.device.createBuffer({size:n,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});try{let s=e.getCommandEncoder();e.endComputePass(),s.copyBufferToBuffer(t,0,i,0,n),e.flush(),await i.mapAsync(GPUMapMode.READ);let o=i.getMappedRange();if(a){let l=a();return l.set(new Uint8Array(o,0,r)),l}else return new Uint8Array(o.slice(0,r))}finally{i.destroy()}},Ou=class{constructor(e){this.backend=e,this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.buffersPending=[],this.capturedPendingBuffers=new Map;for(let[t]of Di)Tn.push(t),this.freeBuffers.set(t,[]),this.freeUniformBuffers.set(t,[]);this.sessionCount=0}upload(e,t){let r=t.buffer,a=t.byteOffset,n=t.byteLength,i=En(n),s=this.storageCache.get(e);if(!s)throw new Error("gpu data for uploading does not exist");if(Number(s.originalSize)!==n)throw new Error(`inconsistent data size. gpu data size=${s.originalSize}, data size=${n}`);let o=this.backend.device.createBuffer({mappedAtCreation:!0,size:i,usage:GPUBufferUsage.MAP_WRITE|GPUBufferUsage.COPY_SRC}),l=o.getMappedRange();new Uint8Array(l).set(new Uint8Array(r,a,n)),o.unmap();let c=this.backend.device.createCommandEncoder();c.copyBufferToBuffer(o,0,s.gpuData.buffer,0,i),this.backend.device.queue.submit([c.finish()]),o.destroy(),ot("verbose",()=>`[WebGPU] GpuDataManager.upload(id=${e})`)}memcpy(e,t){let r=this.storageCache.get(e);if(!r)throw new Error("source gpu data for memcpy does not exist");let a=this.storageCache.get(t);if(!a)throw new Error("destination gpu data for memcpy does not exist");if(r.originalSize!==a.originalSize)throw new Error("inconsistent source and destination gpu data size");let n=En(r.originalSize),i=this.backend.getCommandEncoder();this.backend.endComputePass(),i.copyBufferToBuffer(r.gpuData.buffer,0,a.gpuData.buffer,0,n)}registerExternalBuffer(e,t,r){let a;if(r){if(a=r[0],e===r[1])return ot("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${a}, buffer is the same, skip.`),a;if(this.backend.capturedCommandList.has(this.backend.currentSessionId))throw new Error(`Registering a different external buffer under graph capture mode is not supported yet.
             Please use the previous external buffer!`)}else a=Pi();return this.storageCache.set(a,{gpuData:{id:a,type:0,buffer:e},originalSize:t}),ot("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${a}, registered.`),a}unregisterExternalBuffer(e){e!==void 0&&(this.storageCache.delete(e),ot("verbose",()=>`[WebGPU] GpuDataManager.unregisterExternalBuffer() => id=${e}`))}create(e,t=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST){let r=Cu(e),a,n=(t&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE,i=(t&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM;if(n||i){let o=(n?this.freeBuffers:this.freeUniformBuffers).get(r);o?o.length>0?a=o.pop():a=this.backend.device.createBuffer({size:r,usage:t}):a=this.backend.device.createBuffer({size:r,usage:t})}else a=this.backend.device.createBuffer({size:r,usage:t});let s={id:Pi(),type:0,buffer:a};return this.storageCache.set(s.id,{gpuData:s,originalSize:Number(e)}),ot("verbose",()=>`[WebGPU] GpuDataManager.create(size=${e}) => id=${s.id}`),s}get(e){return this.storageCache.get(e)?.gpuData}release(e){let t=typeof e=="bigint"?Number(e):e,r=this.storageCache.get(t);if(!r){if(this.storageCache.size===0)return 0;throw new Error("releasing data does not exist")}return ot("verbose",()=>`[WebGPU] GpuDataManager.release(id=${t}), gpuDataId=${r.gpuData.id}`),this.storageCache.delete(t),this.buffersPending.push(r.gpuData.buffer),r.originalSize}async download(e,t){let r=this.storageCache.get(Number(e));if(!r)throw new Error("data does not exist");await vs(this.backend,r.gpuData.buffer,r.originalSize,t)}refreshPendingBuffers(){if(this.buffersPending.length!==0)if(this.backend.sessionStatus==="default"){for(let e of this.buffersPending){let t=Di.get(e.size);if((e.usage&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE){let r=this.freeBuffers.get(e.size)||[];t===void 0||r.length>=t?e.destroy():r.push(e)}else if((e.usage&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM){let r=this.freeUniformBuffers.get(e.size)||[];t===void 0||r.length>=t?e.destroy():r.push(e)}else e.destroy()}this.buffersPending=[]}else{let e=this.capturedPendingBuffers.get(this.backend.currentSessionId);e||(e=[],this.capturedPendingBuffers.set(this.backend.currentSessionId,e));for(let t of this.buffersPending)e.push(t);this.buffersPending=[]}}dispose(){this.freeBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.freeUniformBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.storageCache.forEach(e=>{e.gpuData.buffer.destroy()}),this.capturedPendingBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.capturedPendingBuffers=new Map}onCreateSession(){this.sessionCount+=1}onReleaseSession(e){let t=this.capturedPendingBuffers.get(e);t&&(t.forEach(r=>{r.destroy()}),this.capturedPendingBuffers.delete(e)),this.sessionCount-=1,this.sessionCount===0&&(ot("warning",()=>"[WebGPU] Clearing webgpu buffer cache"),this.storageCache.forEach(r=>{r.gpuData.buffer.destroy()}),this.storageCache=new Map)}},$p=(...e)=>new Ou(...e)}),Nu,_t,At=Se(()=>{"use strict";Nu=class{constructor(e){Object.assign(this,e)}get cacheKey(){return this.key||(this.key=Object.getOwnPropertyNames(this).sort().map(e=>`${this[e]}`).join(";")),this.key}},_t=e=>new Nu(e)}),xa,In,Nt,Wt,Fe,Tt,$s,va,Lr,Ue,Ua,be,He,xp,Fs,Du,Sp,rt=Se(()=>{"use strict";Qe(),tt(),xa=64,In=(e,t)=>{if(t===3)throw new Error("vec3 has same alignment as vec4, use vec4 instead");switch(Number(e)){case 10:return t>1?`vec${t}<f16>`:"f16";case 1:return t>1?`vec${t}<f32>`:"f32";case 6:return t>1?`vec${t}<i32>`:"i32";case 12:return t>1?`vec${t}<u32>`:"u32";case 7:if(t>1)throw new Error("currently not supported vecX of uint64 yet");return["vec2<u32>","i32"];case 13:if(t>1)throw new Error("currently not supported vecX of uint64 yet");return["vec2<u32>","u32"];case 9:if(t!==4)throw new Error("bool must be vec4");return["u32","vec4<bool>"];case 22:return"i32";case 21:return"u32";default:throw new Error(`Unknown data type: ${e}`)}},Nt=(e,t=1)=>{let r=In(e,t);return typeof r=="string"?r:r[0]},Wt=(e,t=1)=>{let r=In(e,t);return typeof r=="string"?r:r[1]},Fe=(...e)=>{let t=[];return e.forEach(r=>{r.length!==0&&t.push({type:12,data:r},{type:12,data:pe.computeStrides(r)})}),t},Tt=e=>e%4===0?4:e%2===0?2:1,$s=(e="f32",t,r="0")=>!t||t===1?`${e}(${r})`:`vec${t}<${e}>(${r})`,va=(e,t,r)=>e==="f32"?r:t===1?`f32(${r})`:`vec${t}<f32>(${r})`,Lr=(e,t)=>t===4?`(${e}.x + ${e}.y + ${e}.z + ${e}.w)`:t===2?`(${e}.x + ${e}.y)`:t===3?`(${e}.x + ${e}.y + ${e}.z)`:e,Ue=(e,t,r,a)=>e.startsWith("uniforms.")&&r>4?typeof t=="string"?a==="f16"?`${e}[(${t}) / 8][(${t}) % 8 / 4][(${t}) % 8 % 4]`:`${e}[(${t}) / 4][(${t}) % 4]`:a==="f16"?`${e}[${Math.floor(t/8)}][${Math.floor(t%8/4)}][${t%8%4}]`:`${e}[${Math.floor(t/4)}][${t%4}]`:r>1?`${e}[${t}]`:e,Ua=(e,t,r,a,n)=>{let i=typeof r=="number",s=i?r:r.length,o=[...new Array(s).keys()],l=s<2?"u32":s<=4?`vec${s}<u32>`:`array<u32, ${s}>`,c=In(t,n),f=typeof c=="string"?c:c[1],p=typeof c=="string"?c:c[0],_={indices:l,value:f,storage:p,tensor:t},S=E=>typeof E=="string"?E:`${E}u`,y={offsetToIndices:!1,indicesToOffset:!1,broadcastedIndicesToOffset:!1,set:!1,setByIndices:!1,get:!1,getByIndices:!1},I=i?"uniforms.":"",M=`${I}${e}_shape`,g=`${I}${e}_strides`,h="";for(let E=0;E<s-1;E++)h+=`
    let dim${E} = current / ${Ue(g,E,s)};
    let rest${E} = current % ${Ue(g,E,s)};
    indices[${E}] = dim${E};
    current = rest${E};
    `;h+=`indices[${s-1}] = current;`;let b=s<2?"":`
  fn o2i_${e}(offset: u32) -> ${_.indices} {
    var indices: ${_.indices};
    var current = offset;
    ${h}
    return indices;
  }`,w=E=>(y.offsetToIndices=!0,s<2?E:`o2i_${e}(${E})`),d=[];if(s>=2)for(let E=s-1;E>=0;E--)d.push(`${Ue(g,E,s)} * (indices[${E}])`);let $=s<2?"":`
  fn i2o_${e}(indices: ${_.indices}) -> u32 {
    return ${d.join("+")};
  }`,R=E=>(y.indicesToOffset=!0,s<2?E:`i2o_${e}(${E})`),N=(...E)=>s===0?"0u":`${_.indices}(${E.map(S).join(",")})`,U=(E,x)=>s<2?`${E}`:`${Ue(E,x,s)}`,q=(E,x,T)=>s<2?`${E}=${T};`:`${Ue(E,x,s)}=${T};`,W={},se=(E,x)=>{y.broadcastedIndicesToOffset=!0;let T=`${x.name}broadcastedIndicesTo${e}Offset`;if(T in W)return`${T}(${E})`;let k=[];for(let z=s-1;z>=0;z--){let te=x.indicesGet("outputIndices",z+x.rank-s);k.push(`${U(g,z)} * (${te} % ${U(M,z)})`)}return W[T]=`fn ${T}(outputIndices: ${x.type.indices}) -> u32 {
             return ${k.length>0?k.join("+"):"0u"};
           }`,`${T}(${E})`},V=(E,x)=>(()=>{if(_.storage===_.value)return`${e}[${E}]=${x};`;if(_.storage==="vec2<u32>"&&_.value==="i32")return`${e}[${E}]=vec2<u32>(u32(${x}), select(0u, 0xFFFFFFFFu, ${x} < 0));`;if(_.storage==="vec2<u32>"&&_.value==="u32")return`${e}[${E}]=vec2<u32>(u32(${x}), 0u);`;if(_.storage==="u32"&&_.value==="vec4<bool>")return`${e}[${E}]=dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(${x}));`;throw new Error(`not supported combination of storage type ${_.storage} and value type ${_.value} yet`)})(),v=E=>(()=>{if(_.storage===_.value)return`${e}[${E}]`;if(_.storage==="vec2<u32>"&&_.value==="i32")return`i32(${e}[${E}].x)`;if(_.storage==="vec2<u32>"&&_.value==="u32")return`u32(${e}[${E}].x)`;if(_.storage==="u32"&&_.value==="vec4<bool>")return`vec4<bool>(bool(${e}[${E}] & 0xFFu), bool(${e}[${E}] & 0xFF00u), bool(${e}[${E}] & 0xFF0000u), bool(${e}[${E}] & 0xFF000000u))`;throw new Error(`not supported combination of storage type ${_.storage} and value type ${_.value} yet`)})(),L=s<2?"":`
  fn get_${e}ByIndices(indices: ${_.indices}) -> ${f} {
    return ${v(`i2o_${e}(indices)`)};
  }`,G=s<2?"":(()=>{let E=o.map(T=>`d${T}: u32`).join(", "),x=o.map(T=>`d${T}`).join(", ");return`
  fn get_${e}(${E}) -> ${f} {
    return get_${e}ByIndices(${N(x)});
  }`})(),X=(...E)=>{if(E.length!==s)throw new Error(`indices length must be ${s}`);let x=E.map(S).join(",");return s===0?v("0u"):s===1?v(x[0]):(y.get=!0,y.getByIndices=!0,y.indicesToOffset=!0,`get_${e}(${x})`)},K=E=>s<2?v(E):(y.getByIndices=!0,y.indicesToOffset=!0,`get_${e}ByIndices(${E})`),J=s<2?"":`
  fn set_${e}ByIndices(indices: ${_.indices}, value: ${f}) {
    ${V(`i2o_${e}(indices)`,"value")}
  }`,F=s<2?"":(()=>{let E=o.map(T=>`d${T}: u32`).join(", "),x=o.map(T=>`d${T}`).join(", ");return`
  fn set_${e}(${E}, value: ${f}) {
    set_${e}ByIndices(${N(x)}, value);
  }`})();return{impl:()=>{let E=[],x=!1;return y.offsetToIndices&&(E.push(b),x=!0),y.indicesToOffset&&(E.push($),x=!0),y.broadcastedIndicesToOffset&&(Object.values(W).forEach(T=>E.push(T)),x=!0),y.set&&(E.push(F),x=!0),y.setByIndices&&(E.push(J),x=!0),y.get&&(E.push(G),x=!0),y.getByIndices&&(E.push(L),x=!0),!i&&x&&E.unshift(`const ${M} = ${_.indices}(${r.join(",")});`,`const ${g} = ${_.indices}(${pe.computeStrides(r).join(",")});`),E.join(`
`)},type:_,offsetToIndices:w,indicesToOffset:R,broadcastedIndicesToOffset:se,indices:N,indicesGet:U,indicesSet:q,set:(...E)=>{if(E.length!==s+1)throw new Error(`indices length must be ${s}`);let x=E[s];if(typeof x!="string")throw new Error("value must be string");let T=E.slice(0,s).map(S).join(",");return s===0?V("0u",x):s===1?V(T[0],x):(y.set=!0,y.setByIndices=!0,y.indicesToOffset=!0,`set_${e}(${T}, ${x})`)},setByOffset:V,setByIndices:(E,x)=>s<2?V(E,x):(y.setByIndices=!0,y.indicesToOffset=!0,`set_${e}ByIndices(${E}, ${x});`),get:X,getByOffset:v,getByIndices:K,usage:a,name:e,strides:g,shape:M,rank:s}},be=(e,t,r,a=1)=>Ua(e,t,r,"input",a),He=(e,t,r,a=1)=>Ua(e,t,r,"output",a),xp=(e,t,r)=>Ua(e,t,r,"atomicOutput",1),Fs=(e,t,r,a=1)=>Ua(e,t,r,"internal",a),Du=class{constructor(e,t){this.normalizedDispatchGroup=e,this.limits=t,this.internalVariables=[],this.variables=[],this.uniforms=[],this.variableIndex=0}guardAgainstOutOfBoundsWorkgroupSizes(e){return`if (global_idx >= ${typeof e=="number"?`${e}u`:e}) { return; }`}mainStart(e=xa){let t=typeof e=="number"?e:e[0],r=typeof e=="number"?1:e[1],a=typeof e=="number"?1:e[2];if(t>this.limits.maxComputeWorkgroupSizeX||r>this.limits.maxComputeWorkgroupSizeY||a>this.limits.maxComputeWorkgroupSizeZ)throw new Error(`workgroup size [${t}, ${r}, ${a}] exceeds the maximum workgroup size [${this.limits.maxComputeWorkgroupSizeX}, ${this.limits.maxComputeWorkgroupSizeY}, ${this.limits.maxComputeWorkgroupSizeZ}].`);if(t*r*a>this.limits.maxComputeInvocationsPerWorkgroup)throw new Error(`workgroup size [${t}, ${r}, ${a}] exceeds the maximum workgroup invocations ${this.limits.maxComputeInvocationsPerWorkgroup}.`);let n=this.normalizedDispatchGroup[1]===1&&this.normalizedDispatchGroup[2]===1,i=n?`@builtin(global_invocation_id) global_id : vec3<u32>,
    @builtin(workgroup_id) workgroup_id : vec3<u32>,
    @builtin(local_invocation_index) local_idx : u32,
    @builtin(local_invocation_id) local_id : vec3<u32>`:`@builtin(global_invocation_id) global_id : vec3<u32>,
                                             @builtin(local_invocation_id) local_id : vec3<u32>,
    @builtin(local_invocation_index) local_idx : u32,
    @builtin(workgroup_id) workgroup_id : vec3<u32>,
    @builtin(num_workgroups) num_workgroups : vec3<u32>`,s=n?`let global_idx = global_id.x;
         let workgroup_index = workgroup_id.x;`:`let workgroup_index = workgroup_id.z * num_workgroups[0] * num_workgroups[1] +
             workgroup_id.y * num_workgroups[0] + workgroup_id.x;
         let global_idx = workgroup_index * ${t*r*a}u + local_idx;`;return`@compute @workgroup_size(${t}, ${r}, ${a})
  fn main(${i}) {
    ${s}
  `}appendVariableUniforms(e){e.rank!==0&&(e.shape.startsWith("uniforms.")&&this.uniforms.push({name:e.shape.replace("uniforms.",""),type:"u32",length:e.rank}),e.strides.startsWith("uniforms.")&&this.uniforms.push({name:e.strides.replace("uniforms.",""),type:"u32",length:e.rank}))}declareVariable(e,t){if(e.usage==="internal")throw new Error("cannot use internal variable with declareVariable(). use registerInternalVariables() instead.");this.variables.push(e),this.appendVariableUniforms(e);let r=e.usage==="input"?"read":"read_write",a=e.usage==="atomicOutput"?"atomic<i32>":e.type.storage;return`@group(0) @binding(${t}) var<storage, ${r}> ${e.name}: array<${a}>;`}declareVariables(...e){return e.map(t=>this.declareVariable(t,this.variableIndex++)).join(`
`)}registerInternalVariable(e){if(e.usage!=="internal")throw new Error("cannot use input or output variable with registerInternalVariable(). use declareVariables() instead.");this.internalVariables.push(e),this.appendVariableUniforms(e)}registerInternalVariables(...e){return e.forEach(t=>this.registerInternalVariable(t)),this}registerUniform(e,t,r=1){return this.uniforms.push({name:e,type:t,length:r}),this}registerUniforms(e){return this.uniforms=this.uniforms.concat(e),this}uniformDeclaration(){if(this.uniforms.length===0)return"";let e=[];for(let{name:t,type:r,length:a}of this.uniforms)if(a&&a>4)r==="f16"?e.push(`@align(16) ${t}:array<mat2x4<${r}>, ${Math.ceil(a/8)}>`):e.push(`${t}:array<vec4<${r}>, ${Math.ceil(a/4)}>`);else{let n=a==null||a===1?r:`vec${a}<${r}>`;e.push(`${t}:${n}`)}return`
      struct Uniforms { ${e.join(", ")} };
      @group(0) @binding(${this.variableIndex}) var<uniform> uniforms: Uniforms;`}get additionalImplementations(){return this.uniformDeclaration()+this.variables.map(e=>e.impl()).join(`
`)+this.internalVariables.map(e=>e.impl()).join(`
`)}get variablesInfo(){if(this.uniforms.length===0)return;let e=t=>[12,10,1,6][["u32","f16","f32","i32"].indexOf(t)];return this.uniforms.map(t=>[e(t.type),t.length??1])}},Sp=(e,t)=>new Du(e,t)}),Pu,Vi,Vu,Lu,qu,Hu,rr,kp,Tp,qr=Se(()=>{"use strict";Qe(),tt(),At(),rt(),Pu=(e,t)=>{if(!e||e.length!==1)throw new Error("Transpose requires 1 input.");if(t.length!==0&&t.length!==e[0].dims.length)throw new Error(`perm size ${t.length} does not match input rank ${e[0].dims.length}`)},Vi=(e,t)=>t.length!==0?t:[...new Array(e).keys()].reverse(),Vu=(e,t)=>pe.sortBasedOnPerm(e,Vi(e.length,t)),Lu=(e,t,r,a)=>{let n=`fn perm(i: ${a.type.indices}) -> ${r.type.indices} {
    var a: ${r.type.indices};`;for(let i=0;i<t;++i)n+=`a[${e[i]}]=i[${i}];`;return n+="return a;}"},qu=(e,t)=>{let r=[],a=[];for(let n=0;n<e.length;++n)e[n]!==1&&r.push(e[n]),e[t[n]]!==1&&a.push(t[n]);return{newShape:r,newPerm:a}},Hu=(e,t)=>{let r=0;for(let a=0;a<e.length;++a)if(t[e[a]]!==1){if(e[a]<r)return!1;r=e[a]}return!0},rr=(e,t)=>{let r=e.dataType,a=e.dims.length,n=Vi(a,t),i=Vu(e.dims,n),s=e.dims,o=i,l=a<2||Hu(n,e.dims),c;if(l)return c=y=>{let I=be("input",r,s,4),M=He("output",r,o,4);return`
  ${y.registerUniform("output_size","u32").declareVariables(I,M)}
  ${y.mainStart()}
    ${y.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    output[global_idx] = input[global_idx];
  }`},{name:"TransposeCopy",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let y=pe.size(i);return{outputs:[{dims:i,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(y/64/4)},programUniforms:[{type:12,data:Math.ceil(y/4)}]}},getShaderSource:c};let{newShape:f,newPerm:p}=qu(e.dims,n),_=pe.areEqual(p,[2,3,1]),S=pe.areEqual(p,[3,1,2]);if(f.length===2||_||S){s=_?[f[0],f[1]*f[2]]:S?[f[0]*f[1],f[2]]:f,o=[s[1],s[0]];let y=16;return c=I=>{let M=be("a",r,s.length),g=He("output",r,o.length);return`
  ${I.registerUniform("output_size","u32").declareVariables(M,g)}
  var<workgroup> tile : array<array<${g.type.value}, ${y+1}>, ${y}>;
  ${I.mainStart([y,y,1])}
    let stride = (uniforms.output_shape[1] - 1) / ${y} + 1;
    let workgroup_id_x = workgroup_index % stride;
    let workgroup_id_y = workgroup_index / stride;
    let input_col = workgroup_id_y * ${y}u + local_id.x;
    let input_row = workgroup_id_x * ${y}u + local_id.y;
    if (input_row < uniforms.a_shape[0] && input_col < uniforms.a_shape[1]) {
      tile[local_id.y][local_id.x] = ${M.getByIndices(`${M.type.indices}(input_row, input_col)`)};
    }
    workgroupBarrier();

    let output_col = workgroup_id_x * ${y}u + local_id.x;
    let output_row = workgroup_id_y * ${y}u + local_id.y;
    if (output_row < uniforms.output_shape[0] && output_col < uniforms.output_shape[1]) {
      ${g.setByIndices(`${g.type.indices}(output_row, output_col)`,"tile[local_id.x][local_id.y]")}
    }
  }`},{name:"TransposeShared",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let I=pe.size(i);return{outputs:[{dims:i,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(o[1]/y),y:Math.ceil(o[0]/y)},programUniforms:[{type:12,data:I},...Fe(s,o)]}},getShaderSource:c}}return c=y=>{let I=be("a",r,s.length),M=He("output",r,o.length);return`
  ${y.registerUniform("output_size","u32").declareVariables(I,M)}

  ${Lu(n,a,I,M)}

  ${y.mainStart()}
    ${y.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${M.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${M.setByOffset("global_idx",I.getByIndices("aIndices"))}
  }`},{name:"Transpose",shaderCache:{hint:`${t}`,inputDependencies:["rank"]},getRunData:()=>{let y=pe.size(i);return{outputs:[{dims:i,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(y/64)},programUniforms:[{type:12,data:y},...Fe(s,o)]}},getShaderSource:c}},kp=(e,t)=>{Pu(e.inputs,t.perm),e.compute(rr(e.inputs[0],t.perm))},Tp=e=>_t({perm:e.perm})}),Uu,Wu,Gu,Fu,ju,Xu,Ku,Yu,Zu,Qu,dr,Ep,Ip,Ap,Bp,Rp,Mp,Cp,zp,Op,Np,K2=Se(()=>{"use strict";Qe(),tt(),rt(),js(),qr(),Uu={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate * candidate",logSumExp:"bestValue + exp(candidate)",l1:"bestValue + abs(candidate)",l2:"bestValue + candidate * candidate",logSum:"bestValue + candidate"},Wu={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate",logSumExp:"bestValue + candidate",l1:"bestValue + candidate",l2:"bestValue + candidate",logSum:"bestValue + candidate"},Gu={max:"_A[offset]",min:"_A[offset]",mean:"0",sum:"0",prod:"1",sumSquare:"0",logSumExp:"0",l1:"0",l2:"0",logSum:"0"},Fu={max:"bestValue",min:"bestValue",sum:"bestValue",prod:"bestValue",sumSquare:"bestValue",logSumExp:"log(bestValue)",l1:"bestValue",l2:"sqrt(bestValue)",logSum:"log(bestValue)"},ju=(e,t)=>{let r=[];for(let a=t-e;a<t;++a)r.push(a);return r},Xu=(e,t)=>{let r=[],a=e.length;for(let i=0;i<a;i++)t.indexOf(i)===-1&&r.push(e[i]);let n=t.map(i=>e[i]);return[r,n]},Ku=(e,t)=>{let r=e.length+t.length,a=[],n=0;for(let i=0;i<r;i++)t.indexOf(i)===-1?a.push(e[n++]):a.push(1);return a},Yu=(e,t)=>{for(let r=0;r<e.length;++r)if(e[e.length-r-1]!==t-1-r)return!1;return!0},Zu=(e,t)=>{let r=[];if(!Yu(e,t)){for(let a=0;a<t;++a)e.indexOf(a)===-1&&r.push(a);e.forEach(a=>r.push(a))}return r},Qu=(e,t,r,a,n,i,s)=>{let o=r[0].dims,l=pe.size(i),c=pe.size(s),f=be("_A",r[0].dataType,o),p=He("output",n,i),_=64;l===1&&(_=256);let S=`
          var<workgroup> aBestValues : array<f32, ${_}>;
       `,y=I=>`
        ${I.registerUniform("reduceSize","u32").declareVariables(f,p)}
        ${S}
        fn DIV_CEIL(a : u32, b : u32) -> u32 {
          return ((a - 1u) / b + 1u);
         }
         ${I.mainStart(_)}

          let outputIndex = global_idx / ${_};
          let offset = outputIndex * uniforms.reduceSize;

          var bestValue = f32(${Gu[a]});
          let Length = uniforms.reduceSize;
          for (var k = local_idx; k < Length; k = k + ${_}) {
           let candidate = f32(${f.getByOffset("offset + k")});
           bestValue = ${Uu[a]};
          }
          aBestValues[local_idx] = bestValue;
          workgroupBarrier();

         var reduceSize = min(Length, ${_}u);
         for (var currentSize = reduceSize / 2u; reduceSize > 1u;
             currentSize = reduceSize / 2u) {
           let interval = DIV_CEIL(reduceSize, 2u);
           if (local_idx < currentSize) {
            let candidate = aBestValues[local_idx + interval];
            bestValue = ${Wu[a]};
            aBestValues[local_idx] = bestValue;
           }
           reduceSize = interval;
           workgroupBarrier();
         }

         if (local_idx == 0u) {
          ${p.setByOffset("outputIndex",`${a==="mean"?`${p.type.storage}(bestValue / f32(uniforms.reduceSize))`:`${p.type.storage}(${Fu[a]})`}`)};
         }
        }`;return{name:e,shaderCache:{hint:`${t};${_}`,inputDependencies:["type"]},getShaderSource:y,getRunData:()=>({outputs:[{dims:i,dataType:n}],dispatchGroup:{x:l},programUniforms:[{type:12,data:c}]})}},dr=(e,t,r,a)=>{let n=e.inputs.length===1?r:xs(e.inputs,r),i=n.axes;i.length===0&&!n.noopWithEmptyAxes&&(i=e.inputs[0].dims.map((S,y)=>y));let s=pe.normalizeAxes(i,e.inputs[0].dims.length),o=s,l=e.inputs[0],c=Zu(o,e.inputs[0].dims.length);c.length>0&&(l=e.compute(rr(e.inputs[0],c),{inputs:[0],outputs:[-1]})[0],o=ju(o.length,l.dims.length));let[f,p]=Xu(l.dims,o),_=f;n.keepDims&&(_=Ku(f,s)),e.compute(Qu(t,n.cacheKey,[l],a,e.inputs[0].dataType,_,p),{inputs:[l]})},Ep=(e,t)=>{dr(e,"ReduceMeanShared",t,"mean")},Ip=(e,t)=>{dr(e,"ReduceL1Shared",t,"l1")},Ap=(e,t)=>{dr(e,"ReduceL2Shared",t,"l2")},Bp=(e,t)=>{dr(e,"ReduceLogSumExpShared",t,"logSumExp")},Rp=(e,t)=>{dr(e,"ReduceMaxShared",t,"max")},Mp=(e,t)=>{dr(e,"ReduceMinShared",t,"min")},Cp=(e,t)=>{dr(e,"ReduceProdShared",t,"prod")},zp=(e,t)=>{dr(e,"ReduceSumShared",t,"sum")},Op=(e,t)=>{dr(e,"ReduceSumSquareShared",t,"sumSquare")},Np=(e,t)=>{dr(e,"ReduceLogSumShared",t,"logSum")}}),pr,Ju,Hn,xs,fr,el,tl,rl,al,nl,il,sl,ol,ul,ll,cr,Dp,Pp,Vp,Lp,qp,Hp,Up,Wp,Gp,Fp,js=Se(()=>{"use strict";Qe(),tt(),At(),rt(),K2(),pr=e=>{if(!e||e.length===0||e.length>2)throw new Error("Reduce op requires 1 or 2 inputs.");if(e.length===2&&e[1].dims.length!==1)throw new Error("Invalid axes input dims.")},Ju=e=>["","",`var value = ${e.getByIndices("input_indices")};`,""],Hn=(e,t,r,a,n,i,s=!1,o=!1)=>{let l=[],c=r[0].dims,f=c.length,p=pe.normalizeAxes(n,f),_=!o&&p.length===0;c.forEach((I,M)=>{_||p.indexOf(M)>=0?s&&l.push(1):l.push(I)});let S=l.length,y=pe.size(l);return{name:e,shaderCache:t,getShaderSource:I=>{let M=[],g=be("_A",r[0].dataType,f),h=He("output",i,S),b=a(g,h,p),w=b[2];for(let d=0,$=0;d<f;d++)_||p.indexOf(d)>=0?(s&&$++,w=`for(var j${d}: u32 = 0; j${d} < ${c[d]}; j${d}++) {
                  ${b[2].includes("last_index")?`let last_index = j${d};`:""}
                  ${g.indicesSet("input_indices",d,`j${d}`)}
                  ${w}
                }`):(M.push(`${g.indicesSet("input_indices",d,h.indicesGet("output_indices",$))};`),$++);return`

        ${I.registerUniform("output_size","u32").declareVariables(g,h)}

        ${I.mainStart()}
          ${I.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          var input_indices: ${g.type.indices};
          let output_indices = ${h.offsetToIndices("global_idx")};

          ${M.join(`
`)}
          ${b[0]}       // init ops for reduce max/min
          ${b[1]}
          ${w}
          ${b[3]}
          ${b.length===4?h.setByOffset("global_idx","value"):b.slice(4).join(`
`)}
        }`},getRunData:()=>({outputs:[{dims:l,dataType:i}],dispatchGroup:{x:Math.ceil(y/64)},programUniforms:[{type:12,data:y},...Fe(c,l)]})}},xs=(e,t)=>{let r=[];return e[1].dims[0]>0&&e[1].getBigInt64Array().forEach(a=>r.push(Number(a))),_t({axes:r,keepDims:t.keepDims,noopWithEmptyAxes:t.noopWithEmptyAxes})},fr=(e,t,r,a)=>{let n=e.inputs,i=n.length===1?r:xs(n,r);e.compute(Hn(t,{hint:i.cacheKey,inputDependencies:["rank"]},[n[0]],i.noopWithEmptyAxes&&i.axes.length===0?Ju:a,i.axes,n[0].dataType,i.keepDims,i.noopWithEmptyAxes),{inputs:[0]})},el=(e,t)=>{pr(e.inputs),fr(e,"ReduceLogSum",t,(r,a)=>[`var value = ${a.type.storage}(0);`,"",`value += ${r.getByIndices("input_indices")};`,"value = log(value);"])},tl=(e,t)=>{pr(e.inputs),fr(e,"ReduceL1",t,(r,a)=>[`var value = ${a.type.storage}(0);`,"",`value += abs(${r.getByIndices("input_indices")});`,""])},rl=(e,t)=>{pr(e.inputs),fr(e,"ReduceL2",t,(r,a)=>[`var t = ${a.type.value}(0); var value = ${a.type.value}(0);`,"",`t = ${r.getByIndices("input_indices")}; value += (t * t);`,"value = sqrt(value);"])},al=(e,t)=>{pr(e.inputs),fr(e,"ReduceLogSumExp",t,(r,a)=>[`var value = ${a.type.storage}(0);`,"",`value += exp(${r.getByIndices("input_indices")});`,"value = log(value);"])},nl=(e,t)=>{pr(e.inputs),fr(e,"ReduceMax",t,(r,a,n)=>{let i=[];for(let s=0;s<r.rank;s++)(n.indexOf(s)>=0||n.length===0)&&i.push(r.indicesSet("input_indices",s,0));return[`${i.join(`
`)}`,`var value = ${r.getByIndices("input_indices")};`,`value = max(value, ${r.getByIndices("input_indices")});`,""]})},il=(e,t)=>{pr(e.inputs),fr(e,"ReduceMean",t,(r,a,n)=>{let i=1;for(let s=0;s<r.rank;s++)(n.indexOf(s)>=0||n.length===0)&&(i*=e.inputs[0].dims[s]);return["var sum = f32(0);","",`sum += f32(${r.getByIndices("input_indices")});`,`let value = ${a.type.value}(sum / ${i});`]})},sl=(e,t)=>{pr(e.inputs),fr(e,"ReduceMin",t,(r,a,n)=>{let i=[];for(let s=0;s<r.rank;s++)(n.indexOf(s)>=0||n.length===0)&&i.push(`input_indices[${s}] = 0;`);return[`${i.join(`
`)}`,`var value = ${r.getByIndices("input_indices")};`,`value = min(value, ${r.getByIndices("input_indices")});`,""]})},ol=(e,t)=>{pr(e.inputs),fr(e,"ReduceProd",t,(r,a)=>[`var value = ${a.type.storage}(1);`,"",`value *= ${r.getByIndices("input_indices")};`,""])},ul=(e,t)=>{pr(e.inputs),fr(e,"ReduceSum",t,(r,a)=>[`var value = ${a.type.storage}(0);`,"",`value += ${r.getByIndices("input_indices")};`,""])},ll=(e,t)=>{pr(e.inputs),fr(e,"ReduceSumSquare",t,(r,a)=>[`var t = ${a.type.value}(0); var value = ${a.type.value}(0);`,"",`t = ${r.getByIndices("input_indices")}; value += t * t;`,""])},cr=(e,t,r)=>{if(t.length===0)return r;let a=1,n=1;for(let i=0;i<t.length;i++)t.indexOf(i)===-1?a*=e[i]:n*=e[i];return n<32&&a>1024},Dp=(e,t)=>{cr(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?il(e,t):Ep(e,t)},Pp=(e,t)=>{cr(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?tl(e,t):Ip(e,t)},Vp=(e,t)=>{cr(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?rl(e,t):Ap(e,t)},Lp=(e,t)=>{cr(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?al(e,t):Bp(e,t)},qp=(e,t)=>{cr(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?nl(e,t):Rp(e,t)},Hp=(e,t)=>{cr(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?sl(e,t):Mp(e,t)},Up=(e,t)=>{cr(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?ol(e,t):Cp(e,t)},Wp=(e,t)=>{cr(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?ul(e,t):zp(e,t)},Gp=(e,t)=>{cr(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?ll(e,t):Op(e,t)},Fp=(e,t)=>{cr(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?el(e,t):Np(e,t)}}),Li,jp,Xp,Ss,Y2=Se(()=>{"use strict";Qe(),At(),js(),Li=e=>{if(!e||e.length===0||e.length>2)throw new Error("ArgMinMaxOp op requires 1 or 2 inputs.");if(e[0].dataType!==1)throw new Error("Invalid input type.")},jp=(e,t)=>{Li(e.inputs);let r=(a,n,i)=>{let s=[];for(let o=0;o<a.rank;o++)(i.indexOf(o)>=0||i.length===0)&&s.push(`input_indices[${o}] = 0;`);return[`${s.join(`
`)}`,`var value = ${a.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${a.getByIndices("input_indices")} ${t.selectLastIndex>0?"<=":"<"} value) {
         value = ${a.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",n.setByOffset("global_idx","best_index")]};e.compute(Hn("ArgMin",{hint:t.cacheKey,inputDependencies:["rank"]},[e.inputs[0]],r,[t.axis],7,t.keepDims),{inputs:[0]})},Xp=(e,t)=>{Li(e.inputs);let r=(a,n,i)=>{let s=[];for(let o=0;o<a.rank;o++)(i.indexOf(o)>=0||i.length===0)&&s.push(`input_indices[${o}] = 0;`);return[`${s.join(`
`)}`,`var value = ${a.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${a.getByIndices("input_indices")} ${t.selectLastIndex>0?">=":">"} value) {
         value = ${a.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",n.setByOffset("global_idx","best_index")]};e.compute(Hn("argMax",{hint:t.cacheKey,inputDependencies:["rank"]},[e.inputs[0]],r,[t.axis],7,t.keepDims),{inputs:[0]})},Ss=e=>_t(e)}),dl,An,pl,fl,cl,rn,hl,Kp,Xs=Se(()=>{"use strict";Qe(),tt(),Gs(),rt(),dl=(e,t)=>{let r=e[0],a=e[1],n=e[2],i=e[3],s=e[4],o=e[5];if(s&&o)throw new Error("Attention cannot have both past and attention_bias");if(r.dims.length!==3)throw new Error('Input "input" must have 3 dimensions');let l=r.dims[0],c=r.dims[1],f=r.dims[2];if(n.dims.length!==1)throw new Error('Input "bias" is expected to have 1 dimensions');if(a.dims.length!==2)throw new Error('Input "weights" is expected to have 2 dimensions');if(a.dims[0]!==f)throw new Error("Input 1 dimension 0 should have same length as dimension 2 of input 0");if(n.dims[0]!==a.dims[1])throw new Error('Input "bias" dimension 0 should have same length as dimension 1 of input "weights"');let p=n.dims[0]/3,_=p,S=_;if(t.qkvHiddenSizes.length>0){if(t.qkvHiddenSizes.length!==3)throw new Error("qkv_hidden_sizes attribute should have 3 elements");for(let b of t.qkvHiddenSizes)if(b%t.numHeads!==0)throw new Error("qkv_hidden_sizes should be divisible by num_heads");p=t.qkvHiddenSizes[0],_=t.qkvHiddenSizes[1],S=t.qkvHiddenSizes[2]}let y=c;if(p!==_)throw new Error("qkv_hidden_sizes first element should be same as the second");if(n.dims[0]!==p+_+S)throw new Error('Input "bias" dimension 0 should have same length as sum of Q/K/V hidden sizes');let I=0;if(s){if(_!==S)throw new Error('Input "past" expect k_hidden_size == v_hidden_size');if(s.dims.length!==5)throw new Error('Input "past" must have 5 dimensions');if(s.dims[0]!==2)throw new Error('Input "past" first dimension must be 2');if(s.dims[1]!==l)throw new Error('Input "past" second dimension must be batch_size');if(s.dims[2]!==t.numHeads)throw new Error('Input "past" third dimension must be num_heads');if(s.dims[4]!==_/t.numHeads)throw new Error('Input "past" fifth dimension must be k_hidden_size / num_heads');t.pastPresentShareBuffer||(I=s.dims[3])}let M=y+I,g=-1,h=0;if(i)throw new Error("Mask not supported");if(s)throw new Error("past is not supported");if(o){if(o.dims.length!==4)throw new Error('Input "attention_bias" must have 4 dimensions');if(o.dims[0]!==l||o.dims[1]!==t.numHeads||o.dims[2]!==c||o.dims[3]!==M)throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:l,sequenceLength:c,pastSequenceLength:I,kvSequenceLength:y,totalSequenceLength:M,maxSequenceLength:g,inputHiddenSize:f,hiddenSize:p,vHiddenSize:S,headSize:Math.floor(p/t.numHeads),vHeadSize:Math.floor(S/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:h,scale:t.scale,broadcastResPosBias:!1,passPastInKv:!1,qkvFormat:1}},An=(e,t,r)=>t&&e?`
      let total_sequence_length_input = u32(${t.getByOffset("0")});
      let present_sequence_length = max(total_sequence_length_input, uniforms.past_sequence_length);
      let is_subsequent_prompt: bool = sequence_length > 1 && sequence_length != total_sequence_length_input;
      let is_first_prompt: bool = is_subsequent_prompt == false && sequence_length == total_sequence_length_input;
      total_sequence_length = u32(${e?.getByOffset("batchIdx")}) + 1;
      var past_sequence_length: u32 = 0;
      if (is_first_prompt == false) {
        past_sequence_length = total_sequence_length - sequence_length;
      }
       `:`
    ${r?"let past_sequence_length = uniforms.past_sequence_length":""};
    let present_sequence_length = total_sequence_length;
    `,pl=(e,t,r,a,n,i,s,o)=>{let l=Tt(s?1:i),c=64,f=i/l;f<c&&(c=32);let p=Math.ceil(i/l/c),_=[{type:12,data:t},{type:12,data:r},{type:12,data:a},{type:12,data:n},{type:12,data:f},{type:12,data:p}],S=Nt(e.dataType,l),y=Wt(1,l),I=["type"];s&&I.push("type"),o&&I.push("type");let M=g=>{let h=He("x",e.dataType,e.dims,l),b=[h],w=s?be("seq_lens",s.dataType,s.dims):void 0;w&&b.push(w);let d=o?be("total_sequence_length_input",o.dataType,o.dims):void 0;d&&b.push(d);let $=Wt(e.dataType),R=[{name:"batch_size",type:"u32"},{name:"num_heads",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"sequence_length",type:"u32"},{name:"total_sequence_length",type:"u32"},{name:"elements_per_thread",type:"u32"}];return`
  var<workgroup> thread_max: array<f32, ${c}>;
  var<workgroup> thread_sum: array<f32, ${c}>;
  ${g.registerUniforms(R).declareVariables(...b)}
  ${g.mainStart([c,1,1])}
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let sequence_length = uniforms.sequence_length;
    var total_sequence_length = uniforms.total_sequence_length;
    ${An(w,d,!1)}
    let local_offset = local_idx * uniforms.elements_per_thread;
    let offset = (global_idx / ${c}) * uniforms.total_sequence_length + local_offset;
    let seq_causal_length = ${s?"u32(past_sequence_length + workgroup_id.y + 1)":"total_sequence_length"};
    var thread_max_vector = ${y}(-3.402823e+38f);
    for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
      thread_max_vector = max(${y}(x[offset + i]), thread_max_vector);
    }
    thread_max[local_idx] = ${(()=>{switch(l){case 1:return"thread_max_vector";case 2:return"max(thread_max_vector.x, thread_max_vector.y)";case 4:return"max(max(thread_max_vector.x, thread_max_vector.y), max(thread_max_vector.z, thread_max_vector.w))";default:throw new Error(`Unsupported components: ${l}`)}})()};
    workgroupBarrier();

    var max_value =  f32(-3.402823e+38f);
    for (var i = 0u; i < ${c}; i++) {
      max_value = max(thread_max[i], max_value);
    }

    var sum_vector = ${y}(0);
    for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
      sum_vector += exp(${y}(x[offset + i]) - max_value);
    }
    thread_sum[local_idx] = ${(()=>{switch(l){case 1:return"sum_vector";case 2:return"sum_vector.x + sum_vector.y";case 4:return"sum_vector.x + sum_vector.y + sum_vector.z + sum_vector.w";default:throw new Error(`Unsupported components: ${l}`)}})()};
    workgroupBarrier();

    var sum: f32 = 0;
    for (var i = 0u; i < ${c}; i++) {
      sum += thread_sum[i];
    }

    if (sum == 0) {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
        x[offset + i] = ${h.type.value}(${$}(1.0) / ${$}(seq_causal_length));
      }
    } else {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
        var f32input = ${y}(x[offset + i]);
        x[offset + i] = ${h.type.value}(exp(f32input - max_value) / sum);
      }
    }
      ${s?`
        for (var total_seq_id: u32 = seq_causal_length; total_seq_id + local_offset < uniforms.total_sequence_length; total_seq_id++) {
          x[offset + total_seq_id] = ${h.type.value}(${$}(0));
        }`:""};
  }`};return{name:"AttentionProbsSoftmax",shaderCache:{hint:`${c};${S};${l}`,inputDependencies:I},getShaderSource:M,getRunData:()=>({outputs:[],dispatchGroup:{x:1,y:n,z:t*r},programUniforms:_})}},fl=(e,t,r,a,n,i,s,o,l)=>{let c=s+i.kvSequenceLength,f=[i.batchSize,i.numHeads,i.sequenceLength,c],p=e>1&&a,_=i.kvNumHeads?i.kvNumHeads:i.numHeads,S=p?[i.batchSize,_,c,i.headSize]:void 0,y=i.nReps?i.nReps:1,I=i.scale===0?1/Math.sqrt(i.headSize):i.scale,M=Tt(i.headSize),g=i.headSize/M,h=12,b={x:Math.ceil(c/h),y:Math.ceil(i.sequenceLength/h),z:i.batchSize*i.numHeads},w=[{type:12,data:i.sequenceLength},{type:12,data:g},{type:12,data:c},{type:12,data:i.numHeads},{type:12,data:i.headSize},{type:1,data:I},{type:12,data:s},{type:12,data:i.kvSequenceLength},{type:12,data:y}],d=p&&a&&pe.size(a.dims)>0,$=["type","type"];d&&$.push("type"),n&&$.push("type"),o&&$.push("type"),l&&$.push("type");let R=[{dims:f,dataType:t.dataType,gpuDataType:0}];p&&R.push({dims:S,dataType:t.dataType,gpuDataType:0});let N=U=>{let q=be("q",t.dataType,t.dims,M),W=be("key",r.dataType,r.dims,M),se=[q,W];if(d){let J=be("past_key",a.dataType,a.dims,M);se.push(J)}n&&se.push(be("attention_bias",n.dataType,n.dims));let V=o?be("seq_lens",o.dataType,o.dims):void 0;V&&se.push(V);let v=l?be("total_sequence_length_input",l.dataType,l.dims):void 0;v&&se.push(v);let L=He("output",t.dataType,f),G=[L];p&&G.push(He("present_key",t.dataType,S,M));let X=Wt(1,M),K=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"alpha",type:"f32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}];return`
  const TILE_SIZE = ${h}u;

  var<workgroup> tileQ: array<${q.type.storage}, ${h*h}>;
  var<workgroup> tileK: array<${q.type.storage}, ${h*h}>;
  ${U.registerUniforms(K).declareVariables(...se,...G)}
  ${U.mainStart([h,h,1])}
    // x holds the N and y holds the M
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let kvHeadIdx = ${y===1?"headIdx":"headIdx / uniforms.n_reps"};
    let kv_num_heads = ${y===1?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let m = workgroup_id.y * TILE_SIZE;
    let n = workgroup_id.x * TILE_SIZE;
    let sequence_length = uniforms.M;
    var total_sequence_length = uniforms.N;
    ${An(V,v,!0)}
    let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx;
    let qOffset = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
    ${d&&p?"let pastKeyOffset = absKvHeadIdx * uniforms.past_sequence_length * uniforms.K;":""};
    let kOffset = absKvHeadIdx * uniforms.kv_sequence_length * uniforms.K;
    ${p?"let presentKeyOffset = absKvHeadIdx * uniforms.N * uniforms.K;":""}
    var value = ${X}(0);
    for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (global_id.y < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = q[qOffset + local_id.y * uniforms.K + w + local_id.x];
      }
      if (n + local_id.y < uniforms.N && w + local_id.x < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
      ${d&&p?`
              if (n + local_id.y < past_sequence_length) {
                tileK[idx] = past_key[pastKeyOffset + (n + local_id.y) * uniforms.K + w + local_id.x];
              } else if (n + local_id.y - past_sequence_length < uniforms.kv_sequence_length) {
                tileK[idx] = key[kOffset + (n + local_id.y - past_sequence_length) * uniforms.K + w + local_id.x];
              }`:`
          if (n + local_id.y < uniforms.kv_sequence_length) {
            tileK[idx] = key[kOffset + (n + local_id.y) * uniforms.K + w + local_id.x];
          }`}
      ${p?`if (n + local_id.y < present_sequence_length) {
        present_key[presentKeyOffset + (n + local_id.y) * uniforms.K + w + local_id.x] = tileK[idx];
      }`:""}
      }
      workgroupBarrier();

      for (var k: u32 = 0u; k < TILE_SIZE && w+k < uniforms.K; k++) {
          value += ${X}(tileQ[TILE_SIZE * local_id.y + k] * tileK[TILE_SIZE * local_id.x + k]);
      }

      workgroupBarrier();
    }

    if (global_id.y < uniforms.M && global_id.x < total_sequence_length) {
      let headOffset = workgroup_id.z * uniforms.M * uniforms.N;
      let outputIdx = headOffset + global_id.y * uniforms.N + global_id.x;
      var sum: f32 = ${(()=>{switch(M){case 1:return"value";case 2:return"value.x + value.y";case 4:return"value.x + value.y + value.z + value.w";default:throw new Error(`Unsupported components: ${M}`)}})()};
        output[outputIdx] = ${L.type.value} (sum * uniforms.alpha) + ${n?"attention_bias[outputIdx]":"0.0"};
    }
  }`};return{name:"AttentionProbs",shaderCache:{hint:`${M};${n!==void 0};${a!==void 0};${e}`,inputDependencies:$},getRunData:()=>({outputs:R,dispatchGroup:b,programUniforms:w}),getShaderSource:N}},cl=(e,t,r,a,n,i,s=void 0,o=void 0)=>{let l=i+n.kvSequenceLength,c=n.nReps?n.nReps:1,f=n.vHiddenSize*c,p=e>1&&a,_=n.kvNumHeads?n.kvNumHeads:n.numHeads,S=p?[n.batchSize,_,l,n.headSize]:void 0,y=[n.batchSize,n.sequenceLength,f],I=12,M={x:Math.ceil(n.vHeadSize/I),y:Math.ceil(n.sequenceLength/I),z:n.batchSize*n.numHeads},g=[{type:12,data:n.sequenceLength},{type:12,data:l},{type:12,data:n.vHeadSize},{type:12,data:n.numHeads},{type:12,data:n.headSize},{type:12,data:f},{type:12,data:i},{type:12,data:n.kvSequenceLength},{type:12,data:c}],h=p&&a&&pe.size(a.dims)>0,b=["type","type"];h&&b.push("type"),s&&b.push("type"),o&&b.push("type");let w=[{dims:y,dataType:t.dataType,gpuDataType:0}];p&&w.push({dims:S,dataType:t.dataType,gpuDataType:0});let d=$=>{let R=be("probs",t.dataType,t.dims),N=be("v",r.dataType,r.dims),U=[R,N];h&&U.push(be("past_value",a.dataType,a.dims));let q=s?be("seq_lens",s.dataType,s.dims):void 0;s&&U.push(q);let W=o?be("total_sequence_length_input",o.dataType,o.dims):void 0;o&&U.push(W);let se=[He("output",t.dataType,y)];p&&se.push(He("present_value",t.dataType,S));let V=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"v_hidden_size",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}];return`
  const TILE_SIZE = ${I}u;
  var<workgroup> tileQ: array<${R.type.value}, ${I*I}>;
  var<workgroup> tileV: array<${R.type.value}, ${I*I}>;
  ${$.registerUniforms(V).declareVariables(...U,...se)}
  ${$.mainStart([I,I,1])}
   let headIdx = workgroup_id.z % uniforms.num_heads;
   let batchIdx = workgroup_id.z / uniforms.num_heads;
   let kvHeadIdx = ${c===1?"headIdx":"headIdx / uniforms.n_reps"};
   let kv_num_heads = ${c===1?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
   let m = global_id.y;
   let n = global_id.x;
   let sequence_length = uniforms.M;
   var total_sequence_length = uniforms.K;
   ${An(q,W,!0)}
   let offsetA = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
   let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx; // kvHeadIdx is relative to the batch
   ${h&&p?"let pastValueOffset = absKvHeadIdx * uniforms.N * uniforms.past_sequence_length + n;":""};
   let vOffset = absKvHeadIdx * uniforms.N * uniforms.kv_sequence_length + n;
   ${p?"let presentValueOffset = absKvHeadIdx * uniforms.N * uniforms.K + n;":""}
   var value = ${R.type.storage}(0);
   for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (m < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = probs[offsetA + w + local_id.x];
      }
      if (n < uniforms.N && w + local_id.y < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
        ${h&&p?`
        if (w + local_id.y < past_sequence_length) {
          tileV[idx] = past_value[pastValueOffset + (w + local_id.y) * uniforms.N];
        } else if (w + local_id.y - past_sequence_length < uniforms.kv_sequence_length) {
          tileV[idx] = v[vOffset + (w + local_id.y - past_sequence_length) * uniforms.N];
        }
      `:`
            if (w + local_id.y < uniforms.kv_sequence_length) {
              tileV[idx] = v[vOffset + (w + local_id.y) * uniforms.N];
            }`}
        ${p?`
            if (w + local_id.y < present_sequence_length) {
          present_value[presentValueOffset + (w + local_id.y) * uniforms.N] = tileV[idx];
        }`:""}
      }
     workgroupBarrier();
     for (var k: u32 = 0u; k < TILE_SIZE && w+k < total_sequence_length; k++) {
       value += tileQ[TILE_SIZE * local_id.y + k] * tileV[TILE_SIZE * k + local_id.x];
     }
     workgroupBarrier();
   }

   // we need to transpose output from BNSH_v to BSND_v
   if (m < uniforms.M && n < uniforms.N) {
     let outputIdx = batchIdx * uniforms.M * uniforms.v_hidden_size + m * uniforms.v_hidden_size
       + headIdx * uniforms.N + n;
     output[outputIdx] = value;
   }
  }`};return{name:"AttentionScore",shaderCache:{hint:`${a!==void 0};${e}`,inputDependencies:b},getRunData:()=>({outputs:w,dispatchGroup:M,programUniforms:g}),getShaderSource:d}},rn=(e,t,r,a,n,i,s,o,l,c,f=void 0,p=void 0)=>{let _=Math.min(e.outputCount,1+(s?1:0)+(o?1:0)),S=_>1?c.pastSequenceLength:0,y=S+c.kvSequenceLength,I=l&&pe.size(l.dims)>0?l:void 0,M=[t,r];_>1&&s&&pe.size(s.dims)>0&&M.push(s),I&&M.push(I),f&&M.push(f),p&&M.push(p);let g=e.compute(fl(_,t,r,s,I,c,S,f,p),{inputs:M,outputs:_>1?[-1,1]:[-1]})[0];e.compute(pl(g,c.batchSize,c.numHeads,S,c.sequenceLength,y,f,p),{inputs:f&&p?[g,f,p]:[g],outputs:[]});let h=[g,a];_>1&&o&&pe.size(o.dims)>0&&h.push(o),f&&h.push(f),p&&h.push(p),e.compute(cl(_,g,a,o,c,S,f,p),{inputs:h,outputs:_>1?[0,2]:[0]})},hl=(e,t)=>{let r=[t.batchSize,t.numHeads,t.sequenceLength,t.headSize],a=t.sequenceLength,n=t.inputHiddenSize,i=t.headSize,s=12,o={x:Math.ceil(t.headSize/s),y:Math.ceil(t.sequenceLength/s),z:t.batchSize*t.numHeads},l=[e.inputs[0],e.inputs[1],e.inputs[2]],c=[{type:12,data:a},{type:12,data:n},{type:12,data:i},{type:12,data:t.numHeads},{type:12,data:t.headSize},{type:12,data:t.hiddenSize},{type:12,data:t.hiddenSize+t.hiddenSize+t.vHiddenSize}],f=p=>{let _=He("output_q",l[0].dataType,r),S=He("output_k",l[0].dataType,r),y=He("output_v",l[0].dataType,r),I=be("input",l[0].dataType,l[0].dims),M=be("weight",l[1].dataType,l[1].dims),g=be("bias",l[2].dataType,l[2].dims),h=I.type.storage,b=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"hidden_size",type:"u32"},{name:"ldb",type:"u32"}];return`
  const TILE_SIZE = ${s}u;
  var<workgroup> tileInput: array<${h}, ${s*s}>;
  var<workgroup> tileWeightQ: array<${h}, ${s*s}>;
  var<workgroup> tileWeightK: array<${h}, ${s*s}>;
  var<workgroup> tileWeightV: array<${h}, ${s*s}>;
  ${p.registerUniforms(b).declareVariables(I,M,g,_,S,y)}
  ${p.mainStart([s,s,1])}
    let batchIndex = workgroup_id.z / uniforms.num_heads;
    let headNumber = workgroup_id.z % uniforms.num_heads;
    let m = global_id.y;
    let n = global_id.x;

    let inputOffset = batchIndex * (uniforms.M * uniforms.K) + m * uniforms.K;
    let biasOffsetQ = headNumber * uniforms.head_size;
    let biasOffsetK = uniforms.hidden_size + biasOffsetQ;
    let biasOffsetV = uniforms.hidden_size + biasOffsetK;

    var valueQ = ${h}(0);
    var valueK = ${h}(0);
    var valueV = ${h}(0);
    for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (m < uniforms.M && w + local_id.x < uniforms.K) {
        tileInput[TILE_SIZE * local_id.y + local_id.x] = input[inputOffset + w + local_id.x];
      }
      if (n < uniforms.N && w + local_id.y < uniforms.K) {
        let offset = n + (w + local_id.y) * uniforms.ldb;
        tileWeightQ[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetQ + offset];
        tileWeightK[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetK + offset];
        tileWeightV[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetV + offset];
      }
      workgroupBarrier();
      for (var k: u32 = 0u; k<TILE_SIZE && w+k < uniforms.K; k++) {
        let inputTileOffset = TILE_SIZE * local_id.y + k;
        let weightTileOffset = TILE_SIZE * k + local_id.x;
        valueQ += tileInput[inputTileOffset] * tileWeightQ[weightTileOffset];
        valueK += tileInput[inputTileOffset] * tileWeightK[weightTileOffset];
        valueV += tileInput[inputTileOffset] * tileWeightV[weightTileOffset];
      }

      workgroupBarrier();
    }

    let headOffset = (m * uniforms.N + n) % uniforms.head_size;
    valueQ += bias[headOffset + biasOffsetQ];
    valueK += bias[headOffset + biasOffsetK];
    valueV += bias[headOffset + biasOffsetV];

    let offset = workgroup_id.z * uniforms.M * uniforms.N;
    if (m < uniforms.M && n < uniforms.N) {
      let outputIdx = offset + m * uniforms.N + n;
      output_q[outputIdx] = valueQ;
      output_k[outputIdx] = valueK;
      output_v[outputIdx] = valueV;
    }
  }`};return e.compute({name:"AttentionPrepare",shaderCache:{inputDependencies:["type","type","type"]},getRunData:()=>({outputs:[{dims:r,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:r,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:r,dataType:e.inputs[0].dataType,gpuDataType:0}],dispatchGroup:o,programUniforms:c}),getShaderSource:f},{inputs:l,outputs:[-1,-1,-1]})},Kp=(e,t)=>{let r=dl(e.inputs,t),[a,n,i]=hl(e,r);return rn(e,a,n,i,e.inputs[4],void 0,void 0,void 0,e.inputs[5],r)}}),_l,ml,gl,Yp,Z2=Se(()=>{"use strict";gr(),Qe(),tt(),At(),rt(),_l=(e,t)=>{if(!e||e.length!==5)throw new Error("BatchNormalization requires 5 inputs");let r=(a,n,i)=>{let s=n.length;if(s!==a.length)throw new Error(`${i}: num dimensions != ${s}`);n.forEach((o,l)=>{if(o!==a[l])throw new Error(`${i}: dim[${l}] do not match`)})};if(e[0].dims.length>1){let a=t.format==="NHWC"?t.spatial?e[0].dims.slice(-1):e[0].dims.slice(-1).concat(e[0].dims.slice(1,e[0].dims.length-1)):e[0].dims.slice(1,t.spatial?2:void 0);r(e[1].dims,a,"Invalid input scale"),r(e[2].dims,a,"Invalid input B"),r(e[3].dims,a,"Invalid input mean"),r(e[4].dims,a,"Invalid input var")}else r(e[1].dims,[1],"Invalid input scale"),r(e[2].dims,[1],"Invalid input B"),r(e[3].dims,[1],"Invalid input mean"),r(e[4].dims,[1],"Invalid input var")},ml=(e,t)=>{let{epsilon:r,spatial:a,format:n}=t,i=e[0].dims,s=a?Tt(i[i.length-1]):1,o=n==="NHWC"&&i.length>1?s:1,l=pe.size(i)/s,c=a,f=c?i.length:i,p=be("x",e[0].dataType,e[0].dims,s),_=be("scale",e[1].dataType,e[1].dims,o),S=be("bias",e[2].dataType,e[2].dims,o),y=be("inputMean",e[3].dataType,e[3].dims,o),I=be("inputVar",e[4].dataType,e[4].dims,o),M=He("y",e[0].dataType,f,s),g=()=>{let b="";if(a)b=`let cOffset = ${i.length===1?"0u":n==="NHWC"?`outputIndices[${i.length-1}] / ${s}`:"outputIndices[1]"};`;else if(n==="NCHW")b=`
            ${M.indicesSet("outputIndices","0","0")}
            let cOffset = ${M.indicesToOffset("outputIndices")};`;else{b=`var cIndices = ${_.type.indices}(0);
                       cIndices[0] = outputIndices[${i.length-1}];`;for(let w=1;w<_.rank;w++)b+=`cIndices[${w}] = outputIndices[${w}];`;b+=`let cOffset = ${_.indicesToOffset("cIndices")};`}return b},h=b=>`
  const epsilon = ${r};
  ${b.registerUniform("outputSize","u32").declareVariables(p,_,S,y,I,M)}
  ${b.mainStart()}
  ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
    var outputIndices = ${M.offsetToIndices(`global_idx * ${s}`)};
    ${g()}
    let scale = ${_.getByOffset("cOffset")};
    let bias = ${S.getByOffset("cOffset")};
    let inputMean = ${y.getByOffset("cOffset")};
    let inputVar = ${I.getByOffset("cOffset")};
    let x = ${p.getByOffset("global_idx")};
    let value = (x - inputMean) * inverseSqrt(inputVar + epsilon) * scale + bias;
    ${M.setByOffset("global_idx","value")}
  }`;return{name:"BatchNormalization",shaderCache:{hint:`${t.epsilon}_${t.format}_${a}_${s}`,inputDependencies:c?["rank","type","type","type","type"]:void 0},getShaderSource:h,getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(l/64)},programUniforms:c?[{type:12,data:l},...Fe(i)]:[{type:12,data:l}]})}},gl=e=>_t(e),Yp=(e,t)=>{let{inputs:r,outputCount:a}=e,n=gl({...t,outputCount:a});if(yt.webgpu.validateInputContent&&_l(r,n),t.trainingMode)throw new Error("BatchNormalization trainingMode is not supported yet.");e.compute(ml(r,n))}}),bl,yl,Zp,Q2=Se(()=>{"use strict";tt(),rt(),bl=e=>{if(e[0].dims.length!==3)throw new Error("input should have 3 dimensions");if(![320,640,1280].includes(e[0].dims[2]))throw new Error("number of channels should be 320, 640 or 1280");if(e[1].dims.length!==1)throw new Error("bias is expected to have 1 dimensions");if(e[0].dims[2]!==e[1].dims[0])throw new Error("last dimension of input and bias are not the same")},yl=e=>{let t=e[0].dims,r=e[0].dims[2],a=pe.size(t)/4,n=e[0].dataType,i=be("input",n,t,4),s=be("bias",n,[r],4),o=be("residual",n,t,4),l=He("output",n,t,4);return{name:"BiasAdd",getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(a/64)}}),getShaderSource:c=>`
  const channels = ${r}u / 4;
  ${c.declareVariables(i,s,o,l)}

  ${c.mainStart()}
    ${c.guardAgainstOutOfBoundsWorkgroupSizes(a)}
    let value = ${i.getByOffset("global_idx")}
      + ${s.getByOffset("global_idx % channels")} + ${o.getByOffset("global_idx")};
    ${l.setByOffset("global_idx","value")}
  }`}},Zp=e=>{bl(e.inputs),e.compute(yl(e.inputs))}}),wl,ft,Qp,Jp,ef,tf,rf,af,nf,sf,of,vl,uf,lf,df,pf,Qa,ff,Dn,cf,hf,_f,mf,gf,bf,yf,wf,vf,$f,xf,Sf,kf,Tf,Ef,If,qi,Af,ks,Ts,Bf,Rf,Mf,$l,xl,Cf,Ks=Se(()=>{"use strict";Qe(),tt(),At(),rt(),wl=(e,t,r,a,n,i,s)=>{let o=Math.ceil(t/4),l="";typeof n=="string"?l=`${n}(a)`:l=n("a");let c=be("inputData",r,[o],4),f=He("outputData",a,[o],4),p=[{name:"vec_size",type:"u32"}];return s&&p.push(...s),`
      ${e.registerUniforms(p).declareVariables(c,f)}

  ${i??""}

  ${e.mainStart()}
    ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}

    let a = ${c.getByOffset("global_idx")};
    ${f.setByOffset("global_idx",l)}
  }`},ft=(e,t,r,a,n,i=e.dataType,s,o)=>{let l=[{type:12,data:Math.ceil(pe.size(e.dims)/4)}];return s&&l.push(...s),{name:t,shaderCache:{hint:n,inputDependencies:["type"]},getShaderSource:c=>wl(c,pe.size(e.dims),e.dataType,i,r,a,o),getRunData:c=>({outputs:[{dims:e.dims,dataType:i}],dispatchGroup:{x:Math.ceil(pe.size(c[0].dims)/64/4)},programUniforms:l})}},Qp=e=>{e.compute(ft(e.inputs[0],"Abs","abs"))},Jp=e=>{e.compute(ft(e.inputs[0],"Acos","acos"))},ef=e=>{e.compute(ft(e.inputs[0],"Acosh","acosh"))},tf=e=>{e.compute(ft(e.inputs[0],"Asin","asin"))},rf=e=>{e.compute(ft(e.inputs[0],"Asinh","asinh"))},af=e=>{e.compute(ft(e.inputs[0],"Atan","atan"))},nf=e=>{e.compute(ft(e.inputs[0],"Atanh","atanh"))},sf=e=>_t(e),of=(e,t)=>{let r;switch(t.to){case 10:r="vec4<f16>";break;case 1:r="vec4<f32>";break;case 12:r="vec4<u32>";break;case 6:r="vec4<i32>";break;case 9:r="vec4<bool>";break;default:throw new RangeError(`not supported type (specified in attribute 'to' from 'Cast' operator): ${t.to}`)}e.compute(ft(e.inputs[0],"Cast",r,void 0,t.cacheKey,t.to))},vl=e=>{let t,r,a=e.length>=2&&e[1].data!==0,n=e.length>=3&&e[2].data!==0;switch(e[0].dataType){case 1:t=a?e[1].getFloat32Array()[0]:-34028234663852886e22,r=n?e[2].getFloat32Array()[0]:34028234663852886e22;break;case 10:t=a?e[1].getUint16Array()[0]:64511,r=n?e[2].getUint16Array()[0]:31743;break;default:throw new Error("Unsupport data type")}return _t({min:t,max:r})},uf=(e,t)=>{let r=t||vl(e.inputs),a=Wt(e.inputs[0].dataType);e.compute(ft(e.inputs[0],"Clip",n=>`clamp(${n}, vec4<${a}>(uniforms.min), vec4<${a}>(uniforms.max))`,void 0,r.cacheKey,void 0,[{type:e.inputs[0].dataType,data:r.min},{type:e.inputs[0].dataType,data:r.max}],[{name:"min",type:a},{name:"max",type:a}]),{inputs:[0]})},lf=e=>{e.compute(ft(e.inputs[0],"Ceil","ceil"))},df=e=>{e.compute(ft(e.inputs[0],"Cos","cos"))},pf=e=>{e.compute(ft(e.inputs[0],"Cosh","cosh"))},Qa=e=>_t(e),ff=(e,t)=>{let r=Wt(e.inputs[0].dataType);e.compute(ft(e.inputs[0],"Elu",a=>`elu_vf32(${a})`,`
  const elu_alpha_ = ${r}(${t.alpha});

  fn elu_f32(a: ${r}) -> ${r} {
  return select((exp(a) - 1.0) * elu_alpha_, a, a >= 0.0);
  }

  fn elu_vf32(v: vec4<${r}>) -> vec4<${r}> {
  return vec4(elu_f32(v.x), elu_f32(v.y), elu_f32(v.z), elu_f32(v.w));
  }`,t.cacheKey))},Dn=(e="f32")=>`
const r0: ${e} = 0.3275911;
const r1: ${e} = 0.254829592;
const r2: ${e} = -0.284496736;
const r3: ${e} = 1.421413741;
const r4: ${e} = -1.453152027;
const r5: ${e} = 1.061405429;

fn erf_vf32(v: vec4<${e}>) -> vec4<${e}> {
  let absv = abs(v);
  let x = 1.0 / (1.0 + r0 * absv);
  return sign(v) * (1.0 - ((((r5 * x + r4) * x + r3) * x + r2) * x + r1) * x * exp(-absv * absv));
}`,cf=e=>{let t=Wt(e.inputs[0].dataType);e.compute(ft(e.inputs[0],"Erf",r=>`erf_vf32(${r})`,Dn(t)))},hf=e=>{e.compute(ft(e.inputs[0],"Exp","exp"))},_f=e=>{e.compute(ft(e.inputs[0],"Floor","floor"))},mf=e=>{let t=Wt(e.inputs[0].dataType);e.compute(ft(e.inputs[0],"Gelu",r=>`0.5 * ${r} * (1.0 + erf_vf32(${r} * 0.7071067811865475))`,Dn(t)))},gf=(e,t)=>{let r=Wt(e.inputs[0].dataType);e.compute(ft(e.inputs[0],"LeakyRelu",a=>`select(leaky_relu_alpha_ * ${a}, ${a}, ${a} >= vec4<${r}>(0.0))`,`const leaky_relu_alpha_ = ${r}(${t.alpha});`,t.cacheKey))},bf=e=>{e.compute(ft(e.inputs[0],"Not",t=>`!${t}`))},yf=e=>{e.compute(ft(e.inputs[0],"Neg",t=>`-${t}`))},wf=e=>{e.compute(ft(e.inputs[0],"Reciprocal",t=>`1.0/${t}`))},vf=e=>{let t=Wt(e.inputs[0].dataType);e.compute(ft(e.inputs[0],"Relu",r=>`select(vec4<${t}>(0.0), ${r}, ${r} > vec4<${t}>(0.0))`))},$f=e=>{e.compute(ft(e.inputs[0],"Sigmoid",t=>`(1.0 / (1.0 + exp(-${t})))`))},xf=e=>_t(e),Sf=(e,t)=>{let r=Wt(e.inputs[0].dataType);e.compute(ft(e.inputs[0],"HardSigmoid",a=>`max(vec4<${r}>(0.0), min(vec4<${r}>(1.0), ${t.alpha} * ${a} + vec4<${r}>(${t.beta})))`,void 0,t.cacheKey))},kf=e=>{e.compute(ft(e.inputs[0],"Sin","sin"))},Tf=e=>{e.compute(ft(e.inputs[0],"Sinh","sinh"))},Ef=e=>{e.compute(ft(e.inputs[0],"Sqrt","sqrt"))},If=e=>{e.compute(ft(e.inputs[0],"Tan","tan"))},qi=e=>`sign(${e}) * (1 - exp(-2 * abs(${e}))) / (1 + exp(-2 * abs(${e})))`,Af=e=>{e.compute(ft(e.inputs[0],"Tanh",qi))},ks=(e="f32")=>`
const fast_gelu_a: ${e} = 0.5;
const fast_gelu_b: ${e} = 0.7978845608028654;
const fast_gelu_c: ${e} = 0.035677408136300125;

fn tanh_v(v: vec4<${e}>) -> vec4<${e}> {
  return ${qi("v")};
}
`,Ts=e=>`(fast_gelu_a + fast_gelu_a * tanh_v(${e} * (fast_gelu_c * ${e} * ${e} + fast_gelu_b))) * ${e}`,Bf=e=>{let t=Wt(e.inputs[0].dataType);e.compute(ft(e.inputs[0],"FastGelu",Ts,ks(t),void 0,e.inputs[0].dataType))},Rf=(e,t)=>{let r=Wt(e.inputs[0].dataType);return e.compute(ft(e.inputs[0],"ThresholdedRelu",a=>`select(vec4<${r}>(0.0), ${a}, ${a} > thresholded_relu_alpha_)`,`const thresholded_relu_alpha_ = vec4<${r}>(${t.alpha});`,t.cacheKey)),0},Mf=e=>{e.compute(ft(e.inputs[0],"Log","log"))},$l=(e,t)=>`
const alpha = vec4<${e}>(${t});
const one = ${e}(1.0);
const zero = ${e}(0.0);

fn quick_gelu_impl(x: vec4<${e}>) -> vec4<${e}> {
  let v = x *alpha;
  var x1 : vec4<${e}>;
  for (var i = 0; i < 4; i = i + 1) {
    if (v[i] >= zero) {
      x1[i] = one / (one + exp(-v[i]));
    } else {
      x1[i] = one - one / (one + exp(v[i]));
    }
  }
  return x * x1;
}
`,xl=e=>`quick_gelu_impl(${e})`,Cf=(e,t)=>{let r=Wt(e.inputs[0].dataType);e.compute(ft(e.inputs[0],"QuickGelu",xl,$l(r,t.alpha),t.cacheKey,e.inputs[0].dataType))}}),Sl,kl,zf,J2=Se(()=>{"use strict";tt(),rt(),Ks(),Sl=e=>{if(e[0].dims.length!==3)throw new Error("input should have 3 dimensions");if(![2560,5120,10240].includes(e[0].dims[2]))throw new Error("hidden state should be 2560, 5120 or 10240");if(e[1].dims.length!==1)throw new Error("bias is expected to have 1 dimensions");if(e[0].dims[2]!==e[1].dims[0])throw new Error("last dimension of input and bias are not the same")},kl=e=>{let t=e[0].dims.slice();t[2]=t[2]/2;let r=be("input",e[0].dataType,e[0].dims,4),a=be("bias",e[0].dataType,[e[0].dims[2]],4),n=He("output",e[0].dataType,t,4),i=pe.size(t)/4,s=Nt(e[0].dataType);return{name:"BiasSplitGelu",getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(i/64)}}),getShaderSource:o=>`
  const M_SQRT2 = sqrt(2.0);
  const halfChannels = ${e[0].dims[2]/4/2}u;

  ${o.declareVariables(r,a,n)}

  ${Dn(s)}

  ${o.mainStart()}
    ${o.guardAgainstOutOfBoundsWorkgroupSizes(i)}
    let biasIdx = global_idx % halfChannels;
    let batchIndex = global_idx / halfChannels;
    let inputOffset = biasIdx + batchIndex * halfChannels * 2;
    let valueLeft = input[inputOffset] + bias[biasIdx];
    let valueRight = input[inputOffset + halfChannels] + bias[biasIdx + halfChannels];
    let geluRight = valueRight * 0.5 * (erf_vf32(valueRight / M_SQRT2) + 1);

    ${n.setByOffset("global_idx","valueLeft * geluRight")}
  }`}},zf=e=>{Sl(e.inputs),e.compute(kl(e.inputs))}}),Tl,El,hr,Of,Nf,Df,Pf,Vf,Lf,qf,Hf,Uf,Wf,e_=Se(()=>{"use strict";Qe(),tt(),rt(),Tl=(e,t,r,a,n,i,s,o,l,c,f,p)=>{let _,S;typeof o=="string"?_=S=(h,b)=>`${o}((${h}),(${b}))`:typeof o=="function"?_=S=o:(_=o.scalar,S=o.vector);let y=He("outputData",f,a.length,4),I=be("aData",l,t.length,4),M=be("bData",c,r.length,4),g;if(n)if(i){let h=pe.size(t)===1,b=pe.size(r)===1,w=t.length>0&&t[t.length-1]%4===0,d=r.length>0&&r[r.length-1]%4===0;h||b?g=y.setByOffset("global_idx",S(h?`${I.type.value}(${I.getByOffset("0")}.x)`:I.getByOffset("global_idx"),b?`${M.type.value}(${M.getByOffset("0")}.x)`:M.getByOffset("global_idx"))):g=`
            let outputIndices = ${y.offsetToIndices("global_idx * 4u")};
            let offsetA = ${I.broadcastedIndicesToOffset("outputIndices",y)};
            let offsetB = ${M.broadcastedIndicesToOffset("outputIndices",y)};
            ${y.setByOffset("global_idx",S(s||w?I.getByOffset("offsetA / 4u"):`${I.type.value}(${I.getByOffset("offsetA / 4u")}[offsetA % 4u])`,s||d?M.getByOffset("offsetB / 4u"):`${M.type.value}(${M.getByOffset("offsetB / 4u")}[offsetB % 4u])`))}
          `}else g=y.setByOffset("global_idx",S(I.getByOffset("global_idx"),M.getByOffset("global_idx")));else{if(!i)throw new Error("no necessary to use scalar implementation for element-wise binary op implementation.");let h=(b,w,d="")=>{let $=`aData[indexA${w}][componentA${w}]`,R=`bData[indexB${w}][componentB${w}]`;return`
            let outputIndices${w} = ${y.offsetToIndices(`global_idx * 4u + ${w}u`)};
            let offsetA${w} = ${I.broadcastedIndicesToOffset(`outputIndices${w}`,y)};
            let offsetB${w} = ${M.broadcastedIndicesToOffset(`outputIndices${w}`,y)};
            let indexA${w} = offsetA${w} / 4u;
            let indexB${w} = offsetB${w} / 4u;
            let componentA${w} = offsetA${w} % 4u;
            let componentB${w} = offsetB${w} % 4u;
            ${b}[${w}] = ${d}(${_($,R)});
          `};f===9?g=`
            var data = vec4<u32>(0);
            ${h("data",0,"u32")}
            ${h("data",1,"u32")}
            ${h("data",2,"u32")}
            ${h("data",3,"u32")}
            outputData[global_idx] = dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(data));`:g=`
            ${h("outputData[global_idx]",0)}
            ${h("outputData[global_idx]",1)}
            ${h("outputData[global_idx]",2)}
            ${h("outputData[global_idx]",3)}
          `}return`
        ${e.registerUniform("vec_size","u32").declareVariables(I,M,y)}

        ${p??""}

        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${g}
      }`},El=(e,t,r,a,n,i,s=r.dataType)=>{let o=r.dims.map(I=>Number(I)??1),l=a.dims.map(I=>Number(I)??1),c=!pe.areEqual(o,l),f=o,p=pe.size(o),_=!1,S=!1,y=[c];if(c){let I=$a.calcShape(o,l,!1);if(!I)throw new Error("Can't perform binary op on the given tensors");f=I.slice(),p=pe.size(f);let M=pe.size(o)===1,g=pe.size(l)===1,h=o.length>0&&o[o.length-1]%4===0,b=l.length>0&&l[l.length-1]%4===0;y.push(M),y.push(g),y.push(h),y.push(b);let w=1;for(let d=1;d<f.length;d++){let $=o[o.length-d],R=l[l.length-d];if($===R)w*=$;else break}w%4===0?(S=!0,_=!0):(M||g||h||b)&&(_=!0)}else _=!0;return y.push(_),{name:e,shaderCache:{hint:t+y.map(I=>I.toString()).join("_"),inputDependencies:["rank","rank"]},getShaderSource:I=>Tl(I,o,l,f,_,c,S,n,r.dataType,a.dataType,s,i),getRunData:()=>({outputs:[{dims:f,dataType:s}],dispatchGroup:{x:Math.ceil(p/64/4)},programUniforms:[{type:12,data:Math.ceil(pe.size(f)/4)},...Fe(o,l,f)]})}},hr=(e,t,r,a,n,i)=>{e.compute(El(t,n??"",e.inputs[0],e.inputs[1],r,a,i))},Of=e=>{hr(e,"Add",(t,r)=>`${t}+${r}`)},Nf=e=>{hr(e,"Div",(t,r)=>`${t}/${r}`)},Df=e=>{hr(e,"Equal",{scalar:(t,r)=>`u32(${t}==${r})`,vector:(t,r)=>`vec4<u32>(${t}==${r})`},void 0,void 0,9)},Pf=e=>{hr(e,"Mul",(t,r)=>`${t}*${r}`)},Vf=e=>{let t=be("input",e.inputs[0].dataType,e.inputs[0].dims).type.value;hr(e,"Pow",{scalar:(r,a)=>`pow_custom(${r},${a})`,vector:(r,a)=>`pow_vector_custom(${r},${a})`},`
    fn pow_custom(a : ${t}, b : ${t}) -> ${t} {
      if (b == ${t}(0.0)) {
        return ${t}(1.0);
      } else if (a < ${t}(0.0) && f32(b) != floor(f32(b))) {
        return ${t}(pow(f32(a), f32(b))); // NaN
      }
      return select(sign(a), ${t}(1.0), round(f32(abs(b) % ${t}(2.0))) != 1.0) * ${t}(${t==="i32"?"round":""}(pow(f32(abs(a)), f32(b))));
    }
    fn pow_vector_custom(a : vec4<${t}>, b : vec4<${t}>) -> vec4<${t}> {
      // TODO: implement vectorized pow
      return vec4<${t}>(pow_custom(a.x, b.x), pow_custom(a.y, b.y), pow_custom(a.z, b.z), pow_custom(a.w, b.w));
    }
      `)},Lf=e=>{hr(e,"Sub",(t,r)=>`${t}-${r}`)},qf=e=>{hr(e,"Greater",{scalar:(t,r)=>`u32(${t}>${r})`,vector:(t,r)=>`vec4<u32>(${t}>${r})`},void 0,void 0,9)},Hf=e=>{hr(e,"Less",{scalar:(t,r)=>`u32(${t}<${r})`,vector:(t,r)=>`vec4<u32>(${t}<${r})`},void 0,void 0,9)},Uf=e=>{hr(e,"GreaterOrEqual",{scalar:(t,r)=>`u32(${t}>=${r})`,vector:(t,r)=>`vec4<u32>(${t}>=${r})`},void 0,void 0,9)},Wf=e=>{hr(e,"LessOrEqual",{scalar:(t,r)=>`u32(${t}<=${r})`,vector:(t,r)=>`vec4<u32>(${t}<=${r})`},void 0,void 0,9)}}),Il,Al,Bl,Rl,Gf,Ff,t_=Se(()=>{"use strict";Qe(),tt(),At(),rt(),Il=(e,t)=>{if(!e||e.length<1)throw new Error("too few inputs");let r=0,a=e[r],n=a.dataType,i=a.dims.length;e.forEach((s,o)=>{if(o!==r){if(s.dataType!==n)throw new Error("input tensors should be one type");if(s.dims.length!==i)throw new Error("input tensors should have the same shape");s.dims.forEach((l,c)=>{if(c!==t&&l!==a.dims[c])throw new Error("non concat dimensions must match")})}})},Al=(e,t)=>`
  fn calculateInputIndex(index: u32) -> u32 {
    let sizeInConcatAxis = array<u32, ${e}u>(${t});
    for (var i: u32 = 0u; i < ${e}; i += 1u ) {
      if (index < sizeInConcatAxis[i]) {
        return i;
      }
    }
    return ${e}u;
  }`,Bl=(e,t)=>{let r=e.length,a=[];for(let n=0;n<r;++n){let i=t.setByOffset("global_idx",e[n].getByIndices("indices"));r===1?a.push(i):n===0?a.push(`if (inputIndex == ${n}u) { ${i} }`):n===r-1?a.push(`else { ${i} }`):a.push(`else if (inputIndex == ${n}) { ${i} }`)}return a.join(`
`)},Rl=(e,t,r,a)=>{let n=pe.size(r),i=new Array(e.length),s=new Array(e.length),o=0,l=[],c=[],f=[{type:12,data:n}];for(let I=0;I<e.length;++I)o+=e[I].dims[t],i[I]=o,c.push(e[I].dims.length),s[I]=be(`input${I}`,a,c[I]),l.push("rank"),f.push({type:12,data:i[I]});for(let I=0;I<e.length;++I)f.push(...Fe(e[I].dims));f.push(...Fe(r));let p=He("output",a,r.length),_=p.indicesGet("indices",t),S=Array.from(Array(i.length).keys()).map(I=>`uniforms.sizeInConcatAxis${I}`).join(","),y=I=>`

  ${(()=>{I.registerUniform("outputSize","u32");for(let M=0;M<e.length;M++)I.registerUniform(`sizeInConcatAxis${M}`,"u32");return I.declareVariables(...s,p)})()}

  ${Al(i.length,S)}

  ${I.mainStart()}
    ${I.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

    var indices = ${p.offsetToIndices("global_idx")};

    let inputIndex = calculateInputIndex(${_});
    if (inputIndex != 0u) {
      let sizeInConcatAxis = array<u32, ${i.length}u>(${S});
      ${_} -= sizeInConcatAxis[inputIndex - 1u];
    }

    ${Bl(s,p)}
  }`;return{name:"Concat",shaderCache:{hint:`${t}`,inputDependencies:l},getRunData:()=>({outputs:[{dims:r,dataType:a}],dispatchGroup:{x:Math.ceil(n/64)},programUniforms:f}),getShaderSource:y}},Gf=(e,t)=>{let r=e.inputs,a=r[0].dims,n=pe.normalizeAxis(t.axis,a.length);Il(r,n);let i=a.slice();i[n]=r.reduce((o,l)=>o+(l.dims.length>n?l.dims[n]:0),0);let s=r.filter(o=>pe.size(o.dims)>0);e.compute(Rl(s,n,i,r[0].dataType),{inputs:s})},Ff=e=>_t({axis:e.axis})}),aa,na,ia,Ys,oa=Se(()=>{"use strict";Qe(),tt(),aa=(e,t,r="f32")=>{switch(e.activation){case"Relu":return`value = max(value, ${t}(0.0));`;case"Sigmoid":return`value = (${t}(1.0) / (${t}(1.0) + exp(-value)));`;case"Clip":return`value = clamp(value, ${t}(${r}(uniforms.clip_min)), ${t}(${r}(uniforms.clip_max)));`;case"HardSigmoid":return`value = max(${t}(0.0), min(${t}(1.0), ${r}(uniforms.alpha) * value + ${r}(uniforms.beta)));`;case"LeakyRelu":return`value = select(${r}(uniforms.alpha) * value, value, value >= ${t}(0.0));`;case"Tanh":return`let e2x = exp(-2.0 * abs(value));
              value = sign(value) * (1.0 - e2x) / (1.0 + e2x);
        `;case"":return"";default:throw new Error(`Unsupported activation ${e.activation}`)}},na=(e,t)=>{e.activation==="Clip"?t.push({type:1,data:e.clipMax},{type:1,data:e.clipMin}):e.activation==="HardSigmoid"?t.push({type:1,data:e.alpha},{type:1,data:e.beta}):e.activation==="LeakyRelu"&&t.push({type:1,data:e.alpha})},ia=(e,t)=>{e.activation==="Clip"?t.push({name:"clip_max",type:"f32"},{name:"clip_min",type:"f32"}):e.activation==="HardSigmoid"?t.push({name:"alpha",type:"f32"},{name:"beta",type:"f32"}):e.activation==="LeakyRelu"&&t.push({name:"alpha",type:"f32"})},Ys=e=>{let t=e?.activation||"";if(t==="HardSigmoid"){let[r,a]=e?.activation_params||[.2,.5];return{activation:t,alpha:r,beta:a}}else if(t==="Clip"){let[r,a]=e?.activation_params||[gp,bp];return{activation:t,clipMax:a,clipMin:r}}else if(t==="LeakyRelu"){let[r]=e?.activation_params||[.01];return{activation:t,alpha:r}}return{activation:t}}}),Vt,jf,Zs=Se(()=>{"use strict";Vt=(e,t)=>{switch(e){case 1:return t;case 2:return`vec2<${t}>`;case 3:return`vec3<${t}>`;case 4:return`vec4<${t}>`;default:throw new Error(`${e}-component is not supported.`)}},jf=e=>`
      ${e?"value = value + getBiasByOutputCoords(coords);":""}
      `}),Xf,r_=Se(()=>{"use strict";Xf=e=>`
fn getIndexFromCoords4D(coords : vec4<i32>, shape : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
      shape.y * shape.z * shape.w, shape.z * shape.w, shape.w, 1));
}
fn getOutputIndexFromCoords(coords : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
    i32(${e}.x), i32(${e}.y), i32(${e}.z), 1));
}
`}),en,Qs,Js=Se(()=>{"use strict";Qe(),tt(),rt(),oa(),en=(e,t,r,a,n)=>{let i=a-r;return`
      ${Array.from({length:r}).map((s,o)=>`
      if (${Ue(t.shape,o,t.rank)} != 1) {
        ${t.indicesSet(e,o,Ue(n,o+i,a))}
      } else {
        ${t.indicesSet(e,o,0)}
      }`).join("")}
`},Qs=(e,t,r,a,n=!1,i)=>{let s=e[0].dims,o=e[1].dims,l=s[s.length-2],c=o[o.length-1],f=s[s.length-1],p=Tt(c),_=Tt(f),S=Tt(l),y=pe.size(r)/p/S,I=e.length>2,M=a?a.slice(0,-2):r.slice(0,-2),g=[pe.size(M),l,c],h=[{type:12,data:y},{type:12,data:l},{type:12,data:c},{type:12,data:f}];na(t,h),h.push(...Fe(M,s,o)),I&&h.push(...Fe(e[2].dims)),h.push(...Fe(g));let b=w=>{let d=Fs("batch_dims",e[0].dataType,M.length),$=be("a",e[0].dataType,s.length,_),R=be("b",e[1].dataType,o.length,p),N=He("output",e[0].dataType,g.length,p),U=Nt(N.type.tensor),q=aa(t,N.type.value,U),W=[$,R],se="";if(I){let L=n?p:1;W.push(be("bias",e[2].dataType,e[2].dims.length,L)),se=`${n?`value += bias[col / ${L}];`:`value += ${N.type.value}(bias[row + i]);`}`}let V=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"}];ia(t,V);let v=()=>{let L=`var a_data: ${$.type.value};`;for(let G=0;G<_;G++)L+=`
              let b_data${G} = b[(b_offset + (k + ${G}) * uniforms.N + col) / ${p}];`;for(let G=0;G<S;G++){L+=`a_data = a[(a_offset + (row + ${G}) * uniforms.K + k) / ${_}];`;for(let X=0;X<_;X++)L+=`
            values[${G}] = fma(${R.type.value}(a_data${_===1?"":`[${X}]`}), b_data${X}, values[${G}]);
`}return L};return`
  ${w.registerUniforms(V).registerInternalVariables(d).declareVariables(...W,N)}
  ${w.mainStart()}
    ${w.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let col = (global_idx % (uniforms.N / ${p})) * ${p};
    var index1 = global_idx / (uniforms.N / ${p});
    let stride1 = uniforms.M / ${S};
    let row = (index1 % stride1) * ${S};
    let batch = index1 / stride1;

    ${r.length===2?"":`let batch_indices = ${d.offsetToIndices("batch")};`}

    var a_indices: ${$.type.indices};
    ${en("a_indices",$,$.rank-2,d.rank,"batch_indices")}
    ${$.indicesSet("a_indices",$.rank-2,0)}
    ${$.indicesSet("a_indices",$.rank-1,0)}
    let a_offset = ${$.indicesToOffset("a_indices")};

    var b_indices: ${R.type.indices};
    ${en("b_indices",R,R.rank-2,d.rank,"batch_indices")}
    ${R.indicesSet("b_indices",R.rank-2,0)}
    ${R.indicesSet("b_indices",R.rank-1,0)}
    let b_offset = ${R.indicesToOffset("b_indices")};
    var values: array<${N.type.value}, ${S}>;
    for (var k: u32 = 0u; k < uniforms.K; k = k + ${_}) {
      ${v()}
    }
    for (var i = 0u; i < ${S}u; i++) {
      var value = values[i];
      ${se}
      ${q}
      let cur_indices = ${N.type.indices}(batch, row + i, col);
      let offset = ${N.indicesToOffset("cur_indices")};
      ${N.setByOffset(`offset / ${p}`,"value")};
    }
  }
  `};return{name:"MatMulNaive",shaderCache:{hint:`${t.activation};${p};${_};${S};${n}`,inputDependencies:I?["rank","rank","rank"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:i?i(r):r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(y/64)},programUniforms:h}),getShaderSource:b}}}),Ml,Cl,Es,Hi,zl,Is,Ol,Un,eo=Se(()=>{"use strict";Qe(),tt(),rt(),oa(),Js(),Zs(),Ml=(e,t)=>e?`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          kStart + inputRow,
          globalRowStart / innerElementSize + inputCol${t?", batchIndices":""});
        `:`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          globalRow + innerRow,
          kStart / innerElementSize + inputCol${t?", batchIndices":""});
        `,Cl=(e,t)=>e?`
        let ACached0 = mm_Asub[k * innerElementSize][localRow];
        let ACached1 = mm_Asub[k * innerElementSize + 1][localRow];
        let ACached2 = mm_Asub[k * innerElementSize + 2][localRow];
        ${t===3?"":"let ACached3 = mm_Asub[k * innerElementSize + 3][localRow];"}
        for (var i = 0; i < rowPerThread; i = i + 1) {
          acc[i] = BCached0 * ACached0[i] + acc[i];
          acc[i] = BCached1 * ACached1[i] + acc[i];
          acc[i] = BCached2 * ACached2[i] + acc[i];
          ${t===3?"":"acc[i] = BCached3 * ACached3[i] + acc[i];"}
        }`:`
        for (var i = 0; i < rowPerThread; i = i + 1) {
          let ACached = mm_Asub[tileRow + i][k];
          acc[i] = BCached0 * ACached.x + acc[i];
          acc[i] = BCached1 * ACached.y + acc[i];
          acc[i] = BCached2 * ACached.z + acc[i];
          ${t===3?"":"acc[i] = BCached3 * ACached.w + acc[i];"}
        }`,Es=(e,t,r="f32",a,n=!1,i=32,s=!1,o=32)=>{let l=t[1]*e[1],c=t[0]*e[0],f=n?l:i,p=n?i:l,_=f/t[0],S=i/t[1];if(!((n&&_===4&&e[1]===4||!n&&(_===3||_===4))&&f%t[0]===0&&i%t[1]===0&&e[0]===4))throw new Error(`If transposeA ${n} is true, innerElementSize ${_} and workPerThread[1] ${e[1]} must be 4.
      Otherwise, innerElementSize ${_} must be 3 or 4.
  tileAWidth ${f} must be divisible by workgroupSize[0]${t[0]}. tileInner ${i} must be divisible by workgroupSize[1] ${t[1]}. colPerThread ${e[0]} must be 4.`);return`
var<workgroup> mm_Asub: array<array<vec${_}<${r}>, ${f/_}>, ${p}>;
var<workgroup> mm_Bsub: array<array<vec4<${r}>, ${c/e[0]}>, ${i}>;

const rowPerThread = ${e[1]};
const colPerThread = ${e[0]};
const innerElementSize = ${_};
const tileInner = ${i};

@compute @workgroup_size(${t[0]}, ${t[1]}, ${t[2]})
fn main(@builtin(local_invocation_id) localId : vec3<u32>,
        @builtin(global_invocation_id) globalId : vec3<u32>,
        @builtin(workgroup_id) workgroupId : vec3<u32>) {
  let localRow = i32(localId.y);
  let tileRow = localRow * rowPerThread;
  let tileCol = i32(localId.x);

  let globalRow =i32(globalId.y) * rowPerThread;
  let globalCol = i32(globalId.x);
  let batch = ${s?"0":"i32(globalId.z)"};
  ${a?`let batchIndices = ${a.offsetToIndices("u32(batch)")};`:""}
  let globalRowStart = i32(workgroupId.y) * ${l};

  let num_tiles = ${s?`${Math.ceil(o/i)}`:"(uniforms.dim_inner - 1) / tileInner + 1"};
  var kStart = ${s?`i32(globalId.z) * ${o}`:"0"};

  var acc: array<vec4<${r}>, rowPerThread>;

  // Loop over shared dimension.
  let tileRowB = localRow * ${S};
  for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
          let inputRow = tileRow + innerRow;
          let inputCol = tileCol;
          ${Ml(n,a)}
      }

      // Load one tile of B into local memory.
      for (var innerRow = 0; innerRow < ${S}; innerRow = innerRow + 1) {
          let inputRow = tileRowB + innerRow;
          let inputCol = tileCol;
          mm_Bsub[inputRow][inputCol] = mm_readB(batch, kStart + inputRow, globalCol${a?", batchIndices":""});
      }
      kStart = kStart + tileInner;
      workgroupBarrier();

      // Compute acc values for a single thread.
      for (var k = 0; k < tileInner / innerElementSize; k = k + 1) {
          let BCached0 = mm_Bsub[k * innerElementSize][tileCol];
          let BCached1 = mm_Bsub[k * innerElementSize + 1][tileCol];
          let BCached2 = mm_Bsub[k * innerElementSize + 2][tileCol];
          ${_===3?"":"let BCached3 = mm_Bsub[k * innerElementSize + 3][tileCol];"}

          ${Cl(n,_)}
      }

      workgroupBarrier();
  }

  for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      mm_write(batch, globalRow + innerRow, globalCol, acc[innerRow]);
  }
}`},Hi=(e,t)=>e?`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              kStart + inputRow,
              globalRowStart + inputCol${t?", batchIndices":""});
            `:`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              globalRowStart + inputRow,
              kStart + inputCol${t?", batchIndices":""});
            `,zl=e=>e?"let ACached = mm_Asub[k][tileRow + innerRow];":"let ACached = mm_Asub[tileRow + innerRow][k];",Is=(e,t,r="f32",a,n=!1,i=32,s=!1,o=32,l=!1)=>{let c=e[1]*t[1],f=e[0]*t[0],p=n?c:i,_=n?i:c;if(!(_%t[1]===0&&p%t[0]===0&&i%t[1]===0))throw new Error(`tileAHight ${_} must be divisible by workgroupSize[1]${t[1]}, tileAWidth ${p} must be divisible by workgroupSize[0]${t[0]}, tileInner ${i} must be divisible by workgroupSize[1]${t[1]}`);let S=_/t[1],y=p/t[0],I=i/t[1],M=l?`
    let localRow = i32(localId.y);
    let localCol = i32(localId.x);
    let globalRowStart = i32(workgroupId.y) * ${c};
    let globalColStart = i32(workgroupId.x) * ${f};

    // Loop over shared dimension.
    for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var inputRow = localRow; inputRow < ${_}; inputRow = inputRow + ${t[1]}) {
        for (var inputCol = localCol; inputCol < ${p}; inputCol = inputCol + ${t[0]}) {
          ${Hi(n,a)}
        }
      }
      // Load one tile of B into local memory.
      for (var inputRow = localRow; inputRow < ${i}; inputRow = inputRow + ${t[1]}) {
            for (var inputCol = localCol; inputCol < ${f}; inputCol = inputCol + ${t[0]}) {
          mm_Bsub[inputRow][inputCol] = mm_readB(batch,
            kStart + inputRow,
            globalColStart + inputCol${a?", batchIndices":""});
        }
      }
      kStart = kStart + tileInner;
      workgroupBarrier();

      // Compute acc values for a single thread.
      var BCached : array<${r}, colPerThread>;
      for (var k = 0; k < tileInner; k = k + 1) {
        for (var inner = 0; inner < colPerThread; inner = inner + 1) {
          BCached[inner] = mm_Bsub[k][localCol + inner * ${t[0]}];
        }
        for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
          let ACached = ${n?`mm_Asub[k][localRow + innerRow * ${t[1]}];`:`mm_Asub[localRow + innerRow * ${t[1]}][k];`}
          for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
            acc[innerRow][innerCol] = acc[innerRow][innerCol] +
                ACached * BCached[innerCol];
          }
        }
      }
      workgroupBarrier();
    }
    for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      let gRow = globalRowStart + localRow + innerRow * ${t[1]};
      for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
        let gCol = globalColStart + localCol + innerCol * ${t[0]};
        mm_write(batch, gRow, gCol, acc[innerRow][innerCol]);
      }
    }
    `:`
let tileRow = i32(localId.y) * rowPerThread;
let tileCol = i32(localId.x) * colPerThread;

let globalRow = i32(globalId.y) * rowPerThread;
let globalCol = i32(globalId.x) * colPerThread;
let globalRowStart = i32(workgroupId.y) * ${c};

let tileRowA = i32(localId.y) * ${S};
let tileColA = i32(localId.x) * ${y};
let tileRowB = i32(localId.y) * ${I};
// Loop over shared dimension.
for (var t = 0; t < num_tiles; t = t + 1) {
  // Load one tile of A into local memory.
  for (var innerRow = 0; innerRow < ${S}; innerRow = innerRow + 1) {
    for (var innerCol = 0; innerCol < ${y}; innerCol = innerCol + 1) {
      let inputRow = tileRowA + innerRow;
      let inputCol = tileColA + innerCol;
      ${Hi(n,a)}
    }
  }

  // Load one tile of B into local memory.
  for (var innerRow = 0; innerRow < ${I}; innerRow = innerRow + 1) {
    for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
      let inputRow = tileRowB + innerRow;
      let inputCol = tileCol + innerCol;
      mm_Bsub[inputRow][inputCol] = mm_readB(batch,
        kStart + inputRow,
        globalCol + innerCol${a?", batchIndices":""});
    }
  }
  kStart = kStart + tileInner;
  workgroupBarrier();

  // Compute acc values for a single thread.
  var BCached : array<${r}, colPerThread>;
  for (var k = 0; k < tileInner; k = k + 1) {
    for (var inner = 0; inner < colPerThread; inner = inner + 1) {
      BCached[inner] = mm_Bsub[k][tileCol + inner];
    }

    for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      ${zl(n)}
      for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
        acc[innerRow][innerCol] = acc[innerRow][innerCol] + ACached * BCached[innerCol];
      }
    }
  }

  workgroupBarrier();
}

for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
  for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
    mm_write(batch, globalRow + innerRow, globalCol + innerCol,
        acc[innerRow][innerCol]);
  }
}
`;return`
  var<workgroup> mm_Asub : array<array<${r}, ${p}>, ${_}>;
  var<workgroup> mm_Bsub : array<array<${r}, ${f}>, ${i}>;
  const rowPerThread = ${e[1]};
  const colPerThread = ${e[0]};
  const tileInner = ${i};

@compute @workgroup_size(${t[0]}, ${t[1]}, ${t[2]})
fn main(@builtin(local_invocation_id) localId : vec3<u32>,
        @builtin(global_invocation_id) globalId : vec3<u32>,
        @builtin(workgroup_id) workgroupId : vec3<u32>) {
    let batch = ${s?"0":"i32(globalId.z)"};
    ${a?`let batchIndices = ${a.offsetToIndices("u32(batch)")};`:""}
    let num_tiles = ${s?`${Math.ceil(o/i)}`:"(uniforms.dim_inner - 1) / tileInner + 1"};
    var kStart = ${s?`i32(globalId.z) * ${o}`:"0"};

    var acc : array<array<${r}, colPerThread>, rowPerThread>;
    ${M}
  }
`},Ol=(e,t,r,a,n=!1)=>{let[i,s,o,l]=a,c=Nt(a[0].type.tensor);return`
    fn mm_readA(batch: i32, row: i32, colIn: i32, batchIndices: ${i.type.indices}) -> ${Vt(e,c)} {
      var value = ${Vt(e,c)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_a_outer && col < uniforms.dim_inner)
      {
        var aIndices: ${s.type.indices};
        ${en("aIndices",s,s.rank-2,i.rank,"batchIndices")}
        ${s.indicesSet("aIndices",s.rank-2,"u32(row)")}
        ${s.indicesSet("aIndices",s.rank-1,"u32(colIn)")}
        value = ${s.getByIndices("aIndices")};
      }
      return value;
    }

    fn mm_readB(batch: i32, row: i32, colIn: i32, batchIndices: ${i.type.indices}) -> ${Vt(e,c)} {
      var value = ${Vt(e,c)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_inner && col < uniforms.dim_b_outer)
      {
        var bIndices: ${o.type.indices};
        ${en("bIndices",o,o.rank-2,i.rank,"batchIndices")}
        ${o.indicesSet("bIndices",o.rank-2,"u32(row)")}
        ${o.indicesSet("bIndices",o.rank-1,"u32(colIn)")}
        value = ${o.getByIndices("bIndices")};
      }
      return value;
    }

    fn mm_write(batch: i32, row: i32, colIn: i32, valueIn: ${Vt(e,c)}) {
      let col = colIn * ${e};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer) {
        var value = valueIn;
        let coords = vec3<i32>(batch, row, colIn);
        ${t?`value = value + ${n?"bias[colIn]":`${Vt(e,c)}(bias[row])`};`:""}
        ${r}
        ${l.setByIndices("vec3<u32>(coords)","value")}
      }
    }
    `},Un=(e,t,r,a,n=!1,i)=>{let s=e[0].dims,o=e[1].dims,l=s.slice(0,-2),c=o.slice(0,-2),f=a?a.slice(0,-2):r.slice(0,-2),p=pe.size(f),_=s[s.length-2],S=s[s.length-1],y=o[o.length-1],I=S%4===0&&y%4===0,M=_<=8?[4,1,1]:[4,4,1],g=[8,8,1],h=[Math.ceil(y/g[0]/M[0]),Math.ceil(_/g[1]/M[1]),Math.ceil(p/g[2]/M[2])],b=I?4:1,w=[...l,_,S/b],d=w.length,$=[...c,S,y/b],R=$.length,N=[p,_,y/b],U=[{type:6,data:_},{type:6,data:y},{type:6,data:S}];na(t,U),U.push(...Fe(f,w,$));let q=["rank","rank"],W=e.length>2;W&&(U.push(...Fe(e[2].dims)),q.push("rank")),U.push(...Fe(N));let se=V=>{let v=f.length,L=Fs("batchDims",e[0].dataType,v,1),G=Nt(e[0].dataType),X=be("a",e[0].dataType,d,b),K=be("b",e[1].dataType,R,b),J=He("result",e[0].dataType,N.length,b),F=[X,K];if(W){let z=n?b:1;F.push(be("bias",e[2].dataType,e[2].dims.length,z))}let E=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"}];ia(t,E);let x=Nt(J.type.tensor),T=aa(t,J.type.value,x),k=Ol(b,W,T,[L,X,K,J],n);return`
  ${V.registerUniforms(E).registerInternalVariables(L).declareVariables(...F,J)}
  ${k}
  ${I?Es(M,g,G,L):Is(M,g,G,L)}
                   `};return{name:"MatMul",shaderCache:{hint:`${M};${t.activation};${I};${n}`,inputDependencies:q},getRunData:()=>({outputs:[{dims:i?i(r):r,dataType:e[0].dataType}],dispatchGroup:{x:h[0],y:h[1],z:h[2]},programUniforms:U}),getShaderSource:se}}}),Nl,Kf,a_=Se(()=>{"use strict";Qe(),Mr(),rt(),oa(),Zs(),r_(),eo(),Nl=(e,t,r,a,n=!1,i,s=4,o=4,l=4,c="f32")=>{let f=U=>{switch(U){case 1:return"resData = x[xIndex];";case 3:return`resData = vec3<${c}>(x[xIndex], x[xIndex + 1], x[xIndex + 2]);`;case 4:return"resData = x[xIndex / 4];";default:throw new Error(`innerElementSize ${U} is not supported.`)}},p=U=>{switch(U){case 1:return"return w[row * i32(uniforms.w_shape[3]) + colIn];";case 4:return"return w[row * i32(uniforms.w_shape[3]) / 4 + colIn];";default:throw new Error(`innerElementSize ${U} is not supported.`)}},_=e?`
    let coord = vec4<i32>(batch, xRow, xCol, xCh);
    `:`
    let coord = vec4<i32>(batch, xCh, xRow, xCol);
    `,S=e?`
    let coords = vec4<i32>(
      batch,
      row / outWidth,
      row % outWidth,
      col);
    `:`
    let coords = vec4<i32>(
      batch,
      row,
      col / outWidth,
      col % outWidth);
    `,y=e?"i32(uniforms.x_shape[1])":"i32(uniforms.x_shape[2])",I=e?"i32(uniforms.x_shape[2])":"i32(uniforms.x_shape[3])",M=e?"row":"col",g=e?"col":"row",h=`
    let inChannels = i32(uniforms.w_shape[2]);
    let outWidth = ${e?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
    let outRow = ${M} / outWidth;
    let outCol = ${M} % outWidth;

    let WRow = ${g} / (i32(uniforms.w_shape[1]) * inChannels);
    let WCol = ${g} / inChannels % i32(uniforms.w_shape[1]);
    let xRow = outRow * uniforms.stride[0] + uniforms.dilation[0] * WRow - uniforms.pad[0];
    let xCol = outCol * uniforms.stride[1] + uniforms.dilation[1] * WCol - uniforms.pad[1];
    let xCh = ${g} % inChannels;
    var resData = ${Vt(s,c)}(0.0);
    // The bounds checking is always needed since we use it to pad zero for
    // the 'same' padding type.
    if (xRow >= 0 && xRow < ${y} && xCol >= 0 && xCol < ${I}) {
      ${_}
      let xIndex = getIndexFromCoords4D(coord, vec4<i32>(uniforms.x_shape));
      ${f(s)}
    }
    return resData;`,b=e?t&&a?`
    let col = colIn * ${s};
    ${h}`:`
    let col = colIn * ${s};
    if (row < uniforms.dim_a_outer && col < uniforms.dim_inner) {
      ${h}
    }
    return ${Vt(s,c)}(0.0);`:a&&r?`
    let col = colIn * ${s};
    ${h}`:`
    let col = colIn * ${s};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${h}
    }
    return ${Vt(s,c)}(0.0);`,w=e?a&&r?p(o):`
    let col = colIn * ${o};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${p(o)}
    }
    return ${Vt(o,c)}(0.0);`:`
    let col = colIn * ${o};
    if (row < uniforms.dim_inner && col < uniforms.dim_a_outer) {
      ${p(o)}
    }
    return ${Vt(o,c)}(0.0);`,d=Vt(l,c),$=Vt(e?s:o,c),R=Vt(e?o:s,c),N=aa(i,d,c);return`
    fn mm_readA(batch: i32, row : i32, colIn : i32) -> ${$} {
      ${e?b:w}
    }

    fn mm_readB(batch: i32, row : i32, colIn : i32) -> ${R} {
      ${e?w:b}
    }

    fn mm_write(batch: i32, row : i32, colIn : i32, valueIn : ${d}) {
      let col = colIn * ${l};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer)
      {
      var value = valueIn;
      let outWidth = ${e?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
      ${S}
      ${jf(n)}
      ${N}
      setOutputAtCoords(coords[0], coords[1], coords[2], coords[3], value);
      }
    }`},Kf=(e,t,r,a,n,i,s,o,l)=>{let c=t.format==="NHWC",f=c?e[0].dims[3]:e[0].dims[1],p=r[0],_=c?r[2]:r[3],S=c?r[1]:r[2],y=c?r[3]:r[1],I=c&&(f%4===0||f%3===0)&&y%4===0,M=c?y:_*S,g=c?_*S:y,h=[8,8,1],b=a<=8?[4,1,1]:[4,4,1],w=[Math.ceil(M/h[0]/b[0]),Math.ceil(g/h[1]/b[1]),Math.ceil(p/h[2]/b[2])];ot("verbose",()=>`[conv2d_mm_webgpu] dispatch = ${w}`);let d=I?c&&f%4!==0?3:4:1,$=h[1]*b[1],R=h[0]*b[0],N=Math.max(h[0]*d,h[1]),U=a%$===0,q=n%R===0,W=i%N===0,se=I?[d,4,4]:[1,1,1],V=[{type:6,data:a},{type:6,data:n},{type:6,data:i},{type:6,data:[t.pads[0],t.pads[1]]},{type:6,data:t.strides},{type:6,data:t.dilations}];na(t,V),V.push(...Fe(e[0].dims,e[1].dims));let v=["rank","rank"];s&&(V.push(...Fe(e[2].dims)),v.push("rank")),V.push(...Fe(r));let L=G=>{let X=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"},{name:"pad",type:"i32",length:2},{name:"stride",type:"i32",length:2},{name:"dilation",type:"i32",length:2}];ia(t,X);let K=I?4:1,J=Nt(e[0].dataType),F=`
      fn setOutputAtIndex(flatIndex : i32, value : ${I?`vec4<${J}>`:J}) {
        result[flatIndex] = ${I?`vec4<${J}>`:J}(value);
      }
      fn setOutputAtCoords(d0 : i32, d1 : i32, d2 : i32, d3 : i32, value : ${I?`vec4<${J}>`:J}) {
        let flatIndex = getOutputIndexFromCoords(vec4<i32>(d0, d1, d2, d3));
        setOutputAtIndex(flatIndex ${I?"/ 4":""}, value);
      }`,E=be("x",e[0].dataType,e[0].dims.length,d===3?1:d),x=be("w",e[1].dataType,e[1].dims.length,K),T=[E,x],k=He("result",e[0].dataType,r.length,K);if(s){let z=be("bias",e[2].dataType,e[2].dims.length,K);T.push(z),F+=`
        fn getBiasByOutputCoords(coords : vec4<i32>) -> ${I?`vec4<${J}>`:J} {
          return bias[coords.${c?"w":"y"}${I?"/ 4":""}];
        }`}return`
        ${Xf("uniforms.result_strides")}
        //struct Uniforms { xShape : vec4<i32>, wShape : vec4<i32>, outShape : vec4<i32>,
        //  outShapeStrides: vec3<i32>, filterDims : vec2<i32>, pad : vec2<i32>, stride : vec2<i32>,
        //  dilation : vec2<i32>, dimAOuter : i32, dimBOuter : i32, dimInner : i32 };
        ${G.registerUniforms(X).declareVariables(...T,k)}
        ${F}
        ${Nl(c,U,q,W,s,t,se[0],se[1],se[2],J)}
        ${I?Es(b,h,J,void 0,!c,N):Is(b,h,J,void 0,!c,N,!1,void 0,o)}`};return{name:"Conv2DMatMul",shaderCache:{hint:`${t.cacheKey};${d};${I};${U};${q};${W};${$};${R};${N}`,inputDependencies:v},getRunData:()=>({outputs:[{dims:l?l(r):r,dataType:e[0].dataType}],dispatchGroup:{x:w[0],y:w[1],z:w[2]},programUniforms:V}),getShaderSource:L}}}),Dl,Ui,Wa,Pl,Wi,Vl,Yf,Zf,n_=Se(()=>{"use strict";Qe(),Mr(),tt(),rt(),oa(),Zs(),Dl=e=>{let t=1;for(let r=0;r<e.length;r++)t*=e[r];return t},Ui=e=>typeof e=="number"?[e,e,e]:e,Wa=(e,t)=>t<=1?e:e+(e-1)*(t-1),Pl=(e,t,r,a=1)=>{let n=Wa(t,a);return Math.floor((e[0]*(r-1)-r+n)/2)},Wi=(e,t,r,a,n)=>{n==null&&(n=Pl(e,t[0],a[0]));let i=[0,0,0,r];for(let s=0;s<3;s++)e[s]+2*n>=t[s]&&(i[s]=Math.trunc((e[s]-t[s]+2*n)/a[s]+1));return i},Vl=(e,t,r,a,n,i,s,o,l,c)=>{let f,p,_,S;if(e==="VALID"&&(e=0),typeof e=="number"){f={top:e,bottom:e,left:e,right:e,front:e,back:e};let y=Wi([t,r,a,1],[o,l,c],1,[n,i,s],e);p=y[0],_=y[1],S=y[2]}else if(Array.isArray(e)){if(!e.every((I,M,g)=>I===g[0]))throw Error(`Unsupported padding parameter: ${e}`);f={top:e[0],bottom:e[1],left:e[2],right:e[3],front:e[4],back:e[5]};let y=Wi([t,r,a,1],[o,l,c],1,[n,i,s],e[0]);p=y[0],_=y[1],S=y[2]}else if(e==="SAME_UPPER"){p=Math.ceil(t/n),_=Math.ceil(r/i),S=Math.ceil(a/s);let y=(p-1)*n+o-t,I=(_-1)*i+l-r,M=(S-1)*s+c-a,g=Math.floor(y/2),h=y-g,b=Math.floor(I/2),w=I-b,d=Math.floor(M/2),$=M-d;f={top:b,bottom:w,left:d,right:$,front:g,back:h}}else throw Error(`Unknown padding parameter: ${e}`);return{padInfo:f,outDepth:p,outHeight:_,outWidth:S}},Yf=(e,t,r,a,n,i=!1,s="channelsLast")=>{let o,l,c,f,p;if(s==="channelsLast")[o,l,c,f,p]=e;else if(s==="channelsFirst")[o,p,l,c,f]=e;else throw new Error(`Unknown dataFormat ${s}`);let[_,,S,y,I]=t,[M,g,h]=Ui(r),[b,w,d]=Ui(a),$=Wa(S,b),R=Wa(y,w),N=Wa(I,d),{padInfo:U,outDepth:q,outHeight:W,outWidth:se}=Vl(n,l,c,f,M,g,h,$,R,N),V=i?_*p:_,v=[0,0,0,0,0];return s==="channelsFirst"?v=[o,V,q,W,se]:s==="channelsLast"&&(v=[o,q,W,se,V]),{batchSize:o,dataFormat:s,inDepth:l,inHeight:c,inWidth:f,inChannels:p,outDepth:q,outHeight:W,outWidth:se,outChannels:V,padInfo:U,strideDepth:M,strideHeight:g,strideWidth:h,filterDepth:S,filterHeight:y,filterWidth:I,effectiveFilterDepth:$,effectiveFilterHeight:R,effectiveFilterWidth:N,dilationDepth:b,dilationHeight:w,dilationWidth:d,inShape:e,outShape:v,filterShape:t}},Zf=(e,t,r,a,n,i)=>{let s=i==="channelsLast",o=s?e[0].dims[3]:e[0].dims[1],l=!1,c=[64,1,1],f={x:r.map((h,b)=>b)},p=[Math.ceil(Dl(f.x.map(h=>r[h]))/c[0]),1,1];ot("verbose",()=>`[conv3d_naive_webgpu] dispatch = ${p}`);let _=l?s&&o%4!==0?3:4:1,S=pe.size(r),y=[{type:12,data:S},{type:12,data:a},{type:12,data:n},{type:12,data:t.strides},{type:12,data:t.dilations}];na(t,y),y.push(...Fe(e[0].dims,e[1].dims));let I=["rank","rank"],M=e.length===3;M&&(y.push(...Fe(e[2].dims)),I.push("rank")),y.push(...Fe(r));let g=h=>{let b=[{name:"output_size",type:"u32"},{name:"filter_dims",type:"u32",length:a.length},{name:"pads",type:"u32",length:n.length},{name:"strides",type:"u32",length:t.strides.length},{name:"dilations",type:"u32",length:t.dilations.length}];ia(t,b);let w=l?4:1,d=Nt(e[0].dataType),$=be("x",e[0].dataType,e[0].dims.length,_===3?1:_),R=be("W",e[1].dataType,e[1].dims.length,w),N=[$,R],U=He("result",e[0].dataType,r.length,w),q="";if(M){let V=be("bias",e[2].dataType,e[2].dims.length,w);N.push(V),q+=`
        fn getBiasByOutputCoords(coords : array<u32, 5>) -> ${l?`vec4<${d}>`:d} {
          return bias[${s?Ue("coords",4,5):Ue("coords",1,5)}${l?"/ 4":""}];
        }`}let W=Vt(_,d),se=aa(t,W,d);return`
            ${q}
            fn getX(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> f32 {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${$.getByIndices("aIndices")};
            }
            fn getW(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> f32 {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${R.getByIndices("aIndices")};
            }
          ${h.registerUniforms(b).declareVariables(...N,U)}
          ${h.mainStart()}
          ${h.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
              let coords = ${U.offsetToIndices("global_idx")};
              let batch = ${Ue("coords",0,$.rank)};
              let d2 = ${s?Ue("coords",$.rank-1,$.rank):Ue("coords",1,$.rank)};
              let xFRCCorner = vec3<u32>(${s?Ue("coords",1,$.rank):Ue("coords",2,$.rank)},
              ${s?Ue("coords",2,$.rank):Ue("coords",3,$.rank)},
              ${s?Ue("coords",3,$.rank):Ue("coords",4,$.rank)}) * uniforms.strides - uniforms.pads;
              let xFCorner = xFRCCorner.x;
              let xRCorner = xFRCCorner.y;
              let xCCorner = xFRCCorner.z;
              let xShapeY = ${s?Ue("uniforms.x_shape",1,$.rank):Ue("uniforms.x_shape",2,$.rank)};
              let xShapeZ = ${s?Ue("uniforms.x_shape",2,$.rank):Ue("uniforms.x_shape",3,$.rank)};
              let xShapeW = ${s?Ue("uniforms.x_shape",3,$.rank):Ue("uniforms.x_shape",4,$.rank)};
              let xShapeU = ${s?Ue("uniforms.x_shape",4,$.rank):Ue("uniforms.x_shape",1,$.rank)};
              let inputDepthNearestVec4 = (xShapeU / 4) * 4;
              let inputDepthVec4Remainder = xShapeU % 4;

              var value = 0.0;
              for (var wF = 0u; wF < uniforms.filter_dims[0]; wF++) {
                let xF = xFCorner + wF * uniforms.dilations[0];
                if (xF < 0 || xF >= xShapeY) {
                  continue;
                }

                for (var wR = 0u; wR < uniforms.filter_dims[1]; wR++) {
                  let xR = xRCorner + wR * uniforms.dilations[1];
                  if (xR < 0 || xR >= xShapeZ) {
                    continue;
                  }

                  for (var wC = 0u; wC < uniforms.filter_dims[2]; wC++) {
                    let xC = xCCorner + wC * uniforms.dilations[2];
                    if (xC < 0 || xC >= xShapeW) {
                      continue;
                    }

                    for (var d1 = 0u; d1 < inputDepthNearestVec4; d1 += 4) {
                      ${s?`let xValues = vec4<f32>(
                               getX(batch, xF, xR, xC, d1),
                               getX(batch, xF, xR, xC, d1 + 1),
                               getX(batch, xF, xR, xC, d1 + 2),
                               getX(batch, xF, xR, xC, d1 + 3));
                            `:`let xValues = vec4<f32>(
                               getX(batch, d1, xF, xR, xC),
                               getX(batch, d1 + 1, xF, xR, xC),
                               getX(batch, d1 + 2, xF, xR, xC),
                               getX(batch, d1 + 3, xF, xR, xC));
                            `}
                            let wValues = vec4<f32>(
                              getW(d2, d1, wF, wR, wC),
                              getW(d2, d1 + 1, wF, wR, wC),
                              getW(d2, d1 + 2, wF, wR, wC),
                              getW(d2, d1 + 3, wF, wR, wC));
                      value += dot(xValues, wValues);
                    }
                    if (inputDepthVec4Remainder == 1) {
                        ${s?`value += getX(batch, xF, xR, xC, inputDepthNearestVec4)
                          * getW(d2, inputDepthNearestVec4, wF, wR, wC);`:`value += getX(batch, inputDepthNearestVec4, xF, xR, xC)
                          * getW(d2, inputDepthNearestVec4, wF, wR, wC);`}
                    } else if (inputDepthVec4Remainder == 2) {
                      ${s?`let xValues = vec2<f32>(
                        getX(batch, xF, xR, xC, inputDepthNearestVec4),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1));
                      `:`let xValues = vec2<f32>(
                        getX(batch, inputDepthNearestVec4, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 1, xF, xR, xC));
                    `}
                    let wValues = vec2<f32>(
                      getW(d2, inputDepthNearestVec4, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 1, wF, wR, wC));
                      value += dot(xValues, wValues);
                    } else if (inputDepthVec4Remainder == 3) {
                      ${s?`let xValues = vec3<f32>(
                        getX(batch, xF, xR, xC, inputDepthNearestVec4),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 2));
                      `:`let xValues = vec3<f32>(
                        getX(batch, inputDepthNearestVec4, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 1, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 2, xF, xR, xC));
                    `}
                    let wValues = vec3<f32>(
                      getW(d2, inputDepthNearestVec4, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 1, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 2, wF, wR, wC));
                      value += dot(xValues, wValues);
                    }
                  }
                }
              }
              ${M?"value = value + getBiasByOutputCoords(coords)":""};
              ${se}
              result[global_idx] = f32(value);
          }`};return{name:"Conv3DNaive",shaderCache:{hint:`${t.cacheKey};${s};${_};${M}`,inputDependencies:I},getRunData:()=>({outputs:[{dims:r,dataType:e[0].dataType}],dispatchGroup:{x:p[0],y:p[1],z:p[2]},programUniforms:y}),getShaderSource:g}}}),Qf,Jf,i_=Se(()=>{"use strict";Qe(),tt(),rt(),oa(),Qf=(e,t,r,a)=>{let n=e.length>2,i=n?"value += b[output_channel];":"",s=e[0].dims,o=e[1].dims,l=t.format==="NHWC",c=l?r[3]:r[1],f=c/t.group,p=l&&f>=4?Tt(c):1,_=pe.size(r)/p,S=[{type:12,data:_},{type:12,data:t.dilations},{type:12,data:[t.strides[0],t.strides[1]]},{type:12,data:[t.pads[0],t.pads[1]]},{type:12,data:f}];na(t,S),S.push(...Fe(s,[o[0],o[1],o[2],o[3]/p]));let y=n?["rank","rank","rank"]:["rank","rank"];S.push(...Fe([r[0],r[1],r[2],r[3]/p]));let I=M=>{let g=He("output",e[0].dataType,r.length,p),h=Nt(g.type.tensor),b=aa(t,g.type.value,h),w=be("x",e[0].dataType,s.length),d=be("w",e[1].dataType,o.length,p),$=[w,d];n&&$.push(be("b",e[2].dataType,e[2].dims,p));let R=[{name:"output_size",type:"u32"},{name:"dilations",type:"u32",length:t.dilations.length},{name:"strides",type:"u32",length:2},{name:"pads",type:"u32",length:2},{name:"output_channels_per_group",type:"u32"}];ia(t,R);let N=l?`
      for (var wHeight: u32 = 0u; wHeight < uniforms.w_shape[0]; wHeight++) {
        let xHeight = xRCCorner.x + wHeight * uniforms.dilations[0];

        if (xHeight < 0u || xHeight >= uniforms.x_shape[1]) {
          continue;
        }

        for (var wWidth: u32 = 0u; wWidth < uniforms.w_shape[1]; wWidth++) {
          let xWidth = xRCCorner.y + wWidth * uniforms.dilations[1];
          if (xWidth < 0u || xWidth >= uniforms.x_shape[2]) {
            continue;
          }

          for (var wInChannel: u32 = 0u; wInChannel < uniforms.w_shape[2]; wInChannel++) {
            let input_channel = in_channel_offset + wInChannel;
            let xVal = ${w.get("batch","xHeight","xWidth","input_channel")};
            let wVal = ${d.get("wHeight","wWidth","wInChannel","output_channel")};
            value += xVal * wVal;
          }
        }
      }
      `:`
      for (var wInChannel: u32 = 0u; wInChannel < uniforms.w_shape[1]; wInChannel++) {
        let input_channel = in_channel_offset + wInChannel;
        for (var wHeight: u32 = 0u; wHeight < uniforms.w_shape[2]; wHeight++) {
          let xHeight = xRCCorner.x + wHeight * uniforms.dilations[0];

          if (xHeight < 0u || xHeight >= uniforms.x_shape[2]) {
            continue;
          }

          for (var wWidth: u32 = 0u; wWidth < uniforms.w_shape[3]; wWidth++) {
            let xWidth = xRCCorner.y + wWidth * uniforms.dilations[1];
            if (xWidth < 0u || xWidth >= uniforms.x_shape[3]) {
              continue;
            }

            let xVal = ${w.get("batch","input_channel","xHeight","xWidth")};
            let wVal = ${d.get("output_channel","wInChannel","wHeight","wWidth")};
            value += xVal * wVal;
          }
        }
      }
      `;return`
  ${M.registerUniforms(R).declareVariables(...$,g)}

  ${M.mainStart()}
    ${M.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let outputIndices = ${g.offsetToIndices("global_idx")};
    let batch: u32 = outputIndices[0];
    let output_channel: u32 = outputIndices[${l?3:1}];
    let xRCCorner: vec2<u32> = vec2<u32>(outputIndices[${l?1:2}], outputIndices[${l?2:3}]) * uniforms.strides - uniforms.pads;
    let group_id: u32 = output_channel * ${p} / uniforms.output_channels_per_group;
    var in_channel_offset = group_id * uniforms.w_shape[${l?2:1}];

    var value: ${g.type.value} = ${g.type.value}(0);
    ${N}
    ${i}
    ${b}
    ${g.setByOffset("global_idx","value")}
  }`};return{name:"GroupedConv",shaderCache:{hint:`${t.cacheKey}_${p}`,inputDependencies:y},getRunData:()=>({outputs:[{dims:a?a(r):r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(_/64)},programUniforms:S}),getShaderSource:I}},Jf=(e,t,r,a)=>{let n=e.length>2,i=Tt(r[3]),s=Tt(r[2]),o=pe.size(r)/i/s,l=[e[0].dims[0],e[0].dims[1],e[0].dims[2],e[0].dims[3]/i],c=[e[1].dims[0],e[1].dims[1],e[1].dims[2],e[1].dims[3]/i],f=[r[0],r[1],r[2],r[3]/i],p=[{type:12,data:o},{type:6,data:[t.strides[0],t.strides[1]]},{type:6,data:[t.pads[0],t.pads[1]]}];na(t,p),p.push(...Fe(l,c,f));let _=(s-1)*t.strides[1]+c[1],S=y=>{let I=He("output",e[0].dataType,f.length,i),M=Nt(I.type.tensor),g=aa(t,I.type.value,M),h=be("x",e[0].dataType,l.length,i),b=be("w",e[1].dataType,c.length,i),w=[h,b];n&&w.push(be("b",e[2].dataType,e[2].dims,i));let d=n?"value += b[output_channel];":"",$=[{name:"output_size",type:"u32"},{name:"strides",type:"i32",length:2},{name:"pads",type:"i32",length:2}];return ia(t,$),`
  ${y.registerUniforms($).declareVariables(...w,I)}
  ${y.mainStart()}
    ${y.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let width0 = uniforms.output_shape[3];
    let output_channel = global_idx % width0;
    var index1 = global_idx / width0;
    let width1 = uniforms.output_shape[2] / ${s}u;
    let col = (index1 % width1) * ${s}u;
    index1 = index1 / width1;
    let row = index1 % uniforms.output_shape[1];
    let batch = index1 / uniforms.output_shape[1];

    let x_corner = vec2<i32>(i32(row), i32(col)) * uniforms.strides - uniforms.pads;

    var x_vals: array<${h.type.value}, ${_}>;
    var values: array<${I.type.value}, ${s}>;
    let input_channel = output_channel;
    // Use constant instead of uniform can give better performance for w's height/width.
    for (var w_height: u32 = 0u; w_height < ${c[0]}; w_height++) {
      let x_height = x_corner.x + i32(w_height);
      if (x_height >= 0 && u32(x_height) < uniforms.x_shape[1]) {
        for (var i = 0; i < ${_}; i++) {
          let x_width = x_corner.y + i;
          if (x_width >= 0 && u32(x_width) < uniforms.x_shape[2]) {
            x_vals[i] = ${h.get("batch","u32(x_height)","u32(x_width)","input_channel")};
          } else {
            x_vals[i] = ${h.type.value}(0);
          }
        }
        for (var w_width: u32 = 0u; w_width < ${c[1]}; w_width++) {
          let w_val = ${b.get("w_height","w_width","0","output_channel")};
          for (var i = 0u; i < ${s}u; i++) {
            values[i] = fma(x_vals[i * u32(uniforms.strides[1]) + w_width], w_val, values[i]);
          }
        }
      }
    }

    for (var i = 0u; i < ${s}u; i++) {
      var value = values[i];
      ${d}
      ${g}
      ${I.set("batch","row","col + i","output_channel","value")};
    }
  }`};return{name:"GroupedConv-Vectorize",shaderCache:{hint:`${t.cacheKey};${i};${s};${_};${c[0]};${c[1]}`,inputDependencies:n?["rank","rank","type"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:a?a(r):r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:p}),getShaderSource:S}}}),Ll,Bn,ql,Rn,As,Gi,Hl,Ul,Bs,s_=Se(()=>{"use strict";tt(),a_(),n_(),eo(),i_(),oa(),Js(),qr(),Ll=(e,t,r,a,n,i)=>{let s=e[0],o=e.slice(i?1:2,i?3:4),l=o.length,c=t[0],f=t.slice(2).map((_,S)=>_+(_-1)*(r[S]-1)),p=o.map((_,S)=>_+a[S]+a[S+l]).map((_,S)=>Math.floor((_-f[S]+n[S])/n[S]));return p.splice(0,0,s),p.splice(i?3:1,0,c),p},Bn=[2,3,1,0],ql=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length>5)throw new Error("greater than 5D is not supported");if(e[0].dims.length!==e[1].dims.length)throw new Error("filter does not have same dimension as input");let r=e[0].dims[t.format==="NHWC"?e[0].dims.length-1:1],a=e[1].dims[1]*t.group;if(r!==a)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");if(e.length===3&&(e[2].dims.length!==1||e[1].dims[0]!==e[2].dims[0]))throw new Error("invalid bias");let n=e[0].dims.length-2;if(t.dilations.length!==n)throw new Error(`dilations should be ${n}D`);if(t.strides.length!==n)throw new Error(`strides should be ${n}D`);if(t.pads.length!==n*2)throw new Error(`pads should be ${n*2}D`);if(t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape")},Rn=(e,t)=>{let r=e.kernelShape.slice();r.length<t[1].dims.length-2&&r.push(...Array(t[1].dims.length-2-r.length).fill(0));for(let i=2;i<t[1].dims.length;++i)r[i-2]===0&&(r[i-2]=t[1].dims[i]);let a=e.pads.slice();qn.adjustPadsBasedOnAutoPad(t[0].dims,e.strides,e.dilations,r,a,e.format==="NHWC",e.autoPad);let n=Object.assign({},e);return Object.assign(n,{kernelShape:r,pads:a}),n},As=e=>{let t=Ys(e),r=e.format,a=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][e.auto_pad],n=e.dilations,i=e.group,s=e.kernel_shape,o=e.pads,l=e.strides,c=e.w_is_const();return{autoPad:a,format:r,dilations:n,group:i,kernelShape:s,pads:o,strides:l,wIsConst:c,...t,cacheKey:`${e.format};${t.activation};`}},Gi=(e,t,r,a)=>{let n=r.format==="NHWC",i=Ll(t[0].dims,t[1].dims,r.dilations,r.pads,r.strides,n);if(r.group!==1){let $=[t[0]];if(n){let R=e.kernelCustomData.wT??e.compute(rr(t[1],Bn),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=R),$.push(R)}else $.push(t[1]);t.length===3&&$.push(t[2]),!e.adapterInfo.isArchitecture("ampere")&&n&&t[1].dims[0]===r.group&&t[1].dims[1]===1&&r.dilations[0]===1&&r.dilations[1]===1?e.compute(Jf($,r,i,a),{inputs:$}):e.compute(Qf($,r,i,a),{inputs:$});return}let s=t.length===3,o=t[0].dims[n?1:2],l=t[0].dims[n?2:3],c=t[0].dims[n?3:1],f=t[1].dims[2],p=t[1].dims[3],_=i[n?1:2],S=i[n?2:3],y=i[n?3:1],I=n&&f===o&&p===l&&r.pads[0]===0&&r.pads[1]===0;if(I||f===1&&p===1&&r.dilations[0]===1&&r.dilations[1]===1&&r.strides[0]===1&&r.strides[1]===1&&r.pads[0]===0&&r.pads[1]===0){let $=i[0],R,N,U,q=[];if(n){let V=e.kernelCustomData.wT??e.compute(rr(t[1],Bn),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];if(r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=V),I){let v=o*l*c;R=t[0].reshape([1,$,v]),N=V.reshape([1,v,y]),U=[1,$,y]}else R=t[0].reshape([$,o*l,c]),N=V.reshape([1,c,y]),U=[$,_*S,y];q.push(R),q.push(N)}else R=t[0].reshape([$,c,o*l]),N=t[1].reshape([1,y,c]),U=[$,y,_*S],q.push(N),q.push(R);s&&q.push(t[2]);let W=U[2],se=q[0].dims[q[0].dims.length-1];W<8&&se<8?e.compute(Qs(q,r,i,U,n,a),{inputs:q}):e.compute(Un(q,r,i,U,n,a),{inputs:q});return}let M=!0,g=e.kernelCustomData.wT??e.compute(rr(t[1],Bn),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=g);let h=[t[0],g];s&&h.push(t[2]);let b=n?_*S:y,w=n?y:_*S,d=f*p*c;e.compute(Kf(h,r,i,b,w,d,s,M,a),{inputs:h})},Hl=(e,t)=>{let r=t.format==="NHWC",a=[e.inputs[0].reshape(r?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&a.push(e.inputs[2]);let n=[0,t.pads[0],0,t.pads[1]],i=[1].concat(t.strides),s=[1].concat(t.dilations),o=[1].concat(t.kernelShape),l=Rn({...t,pads:n,strides:i,dilations:s,kernelShape:o},a);Gi(e,a,l,c=>r?[c[0],c[2],c[3]]:[c[0],c[1],c[3]])},Ul=(e,t,r)=>{let a=r.format==="NHWC"?"channelsLast":"channelsFirst",n=Rn(r,t),i=r.autoPad==="NOTSET"?r.pads:r.autoPad,s=Yf(t[0].dims,t[1].dims,r.strides,r.dilations,i,!1,a);e.compute(Zf(t,n,s.outShape,[s.filterDepth,s.filterHeight,s.filterWidth],[s.padInfo.front,s.padInfo.top,s.padInfo.left],a))},Bs=(e,t)=>{if(ql(e.inputs,t),e.inputs[0].dims.length===3)Hl(e,t);else if(e.inputs[0].dims.length===5)Ul(e,e.inputs,t);else{let r=Rn(t,e.inputs);Gi(e,e.inputs,r)}}}),ec,o_=Se(()=>{"use strict";Qe(),Mr(),tt(),rt(),ec=(e,t,r)=>{let a=e.length>2,n=t.outputShape,i=t.format==="NHWC",s=t.group,o=e[1].dims,l=o[2]/s,c=o[3],f=i?Tt(l):1,p=i&&c===1&&l>=4,_=p?Math.floor(l/4)*4:Math.floor(l/f)*f,S=l-_,y=i?Tt(c):1,I=i?c===1?f:y:1,M=pe.size(n)/y,g=[Math.ceil(M/64),1,1];ot("verbose",()=>`[conv2d_backprop_webgpu] dispatch = ${g}`);let h=["rank","rank"],b=[t.strides[0],t.strides[1]],w=[t.kernelShape[i?1:2],t.kernelShape[i?2:3]],d=[t.dilations[0],t.dilations[1]],$=[w[0]+(t.dilations[0]<=1?0:(t.kernelShape[i?1:2]-1)*(t.dilations[0]-1)),w[1]+(t.dilations[1]<=1?0:(t.kernelShape[i?2:3]-1)*(t.dilations[1]-1))],R=[$[0]-1-Math.floor((t.pads[0]+t.pads[2])/2),$[1]-1-Math.floor((t.pads[1]+t.pads[3])/2)],N=[{type:12,data:M},{type:12,data:b},{type:12,data:w},{type:12,data:d},{type:12,data:$},{type:6,data:R},{type:12,data:_},{type:12,data:l},{type:12,data:c},...Fe(e[0].dims,e[1].dims)];a&&(N.push(...Fe(e[2].dims)),h.push("rank")),N.push(...Fe(n));let U=q=>{let W=[{name:"output_size",type:"u32"},{name:"strides",type:"u32",length:b.length},{name:"filter_dims",type:"u32",length:w.length},{name:"dilations",type:"u32",length:w.length},{name:"effective_filter_dims",type:"u32",length:$.length},{name:"pads",type:"i32",length:R.length},{name:"input_channels_per_group_int",type:"u32"},{name:"input_channels_per_group",type:"u32"},{name:"output_channels_per_group",type:"u32"}],se=Nt(e[0].dataType),V=i?1:2,v=i?2:3,L=i?3:1,G=be("W",e[1].dataType,e[1].dims.length,I),X=be("Dy",e[0].dataType,e[0].dims.length,f),K=[X,G];a&&K.push(be("bias",e[2].dataType,[n[L]].length,y));let J=He("result",e[0].dataType,n.length,y),F=()=>{let T="";if(p)f===4?T+=`
        let xValue = ${X.getByOffset("x_offset")};
        let wValue = ${G.getByOffset("w_offset")};
        dotProd = dotProd + dot(xValue, wValue);
        x_offset += 1u;
        w_offset += 1u;`:f===2?T+=`
          dotProd = dotProd + dot(vec4<${se}>(${X.getByOffset("x_offset")}, ${X.getByOffset("x_offset + 1u")}), vec4<${se}>(${G.getByOffset("w_offset")}, ${G.getByOffset("w_offset + 1u")}));
          x_offset += 2u;
          w_offset += 2u;`:f===1&&(T+=`
          dotProd = dotProd + dot(vec4<${se}>(${X.getByOffset("x_offset")}, ${X.getByOffset("x_offset + 1u")}, ${X.getByOffset("x_offset + 2u")}, ${X.getByOffset("x_offset + 3u")}), vec4<${se}>(${G.getByOffset("w_offset")}, ${G.getByOffset("w_offset + 1u")}, ${G.getByOffset("w_offset + 2u")}, ${G.getByOffset("w_offset + 3u")}));
          x_offset += 4u;
          w_offset += 4u;`);else if(T+=`
                  let xValue = ${i?X.getByOffset(`${X.indicesToOffset(`${X.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${f}`):X.get("batch","inputChannel","idyR","idyC")};
        `,f===1)T+=`
          let w_offset = ${G.indicesToOffset(`${G.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel, wOutChannel)`)};
          let wValue = ${G.getByOffset(`w_offset / ${I}`)};
          dotProd = dotProd + xValue * wValue;`;else for(let k=0;k<f;k++)T+=`
            let wValue${k} = ${G.getByOffset(`${G.indicesToOffset(`${G.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel + ${k}, wOutChannel)`)} / ${I}`)};
            dotProd = dotProd + xValue[${k}] * wValue${k};`;return T},E=()=>{if(S===0)return"";if(!p)throw new Error(`packInputAs4 ${p} is not true.`);let T="";if(f===1){T+="dotProd = dotProd";for(let k=0;k<S;k++)T+=`
            + ${X.getByOffset(`x_offset + ${k}`)} * ${G.getByOffset(`w_offset + ${k}`)}`;T+=";"}else if(f===2){if(S!==2)throw new Error(`Invalid inputChannelsRemainder ${S}.`);T+=`
          let xValue = ${X.getByOffset("x_offset")};
          let wValue = ${G.getByOffset("w_offset")};
          dotProd = dotProd + dot(xValue, wValue);`}return T},x=`
            let outputIndices = ${J.offsetToIndices(`global_idx * ${y}`)};
            let batch = ${J.indicesGet("outputIndices",0)};
            let d1 = ${J.indicesGet("outputIndices",L)};
            let r = ${J.indicesGet("outputIndices",V)};
            let c = ${J.indicesGet("outputIndices",v)};
            let dyCorner = vec2<i32>(i32(r), i32(c)) - uniforms.pads;
            let dyRCorner = dyCorner.x;
            let dyCCorner = dyCorner.y;
            let groupId = d1 / uniforms.output_channels_per_group;
            let wOutChannel = d1 - groupId * uniforms.output_channels_per_group;
            // Convolve dy(?, ?, d2) with w(:, :, d1, d2) to compute dx(xR, xC, d1).
            // ? = to be determined. : = across all values in that axis.
            var dotProd = ${J.type.value}(0.0);
            var wR: u32 = 0;
            if (uniforms.dilations.x == 1) {
              // Minimum wR >= 0 that satisfies (dyRCorner + wR) % (uniforms.strides.x) == 0
              wR = u32(((dyRCorner + i32(uniforms.strides.x) - 1) / i32(uniforms.strides.x)) * i32(uniforms.strides.x) - dyRCorner);
            }
            for (; wR < uniforms.effective_filter_dims.x; wR = wR + 1) {
              if (wR % uniforms.dilations.x != 0) {
                continue;
              }
              let dyR = (${se}(dyRCorner) + ${se}(wR)) / ${se}(uniforms.strides[0]);
              let wRPerm = uniforms.filter_dims.x - 1 - wR / uniforms.dilations.x;
              if (dyR < 0.0 || dyR >= ${se}(uniforms.Dy_shape[${V}]) || fract(dyR) > 0.0 ||
                  wRPerm < 0) {
                continue;
              }
              let idyR: u32 = u32(dyR);
              var wC: u32 = 0;
              if (uniforms.dilations.y == 1) {
                // Minimum wC >= 0 that satisfies (dyCCorner + wC) % (uniforms.strides.y) == 0
                wC = u32(((dyCCorner + i32(uniforms.strides.y) - 1) / i32(uniforms.strides.y)) * i32(uniforms.strides.y) - dyCCorner);
              }
              for (; wC < uniforms.effective_filter_dims.y; wC = wC + 1) {
                if (wC % uniforms.dilations.y != 0) {
                  continue;
                }
                let dyC = (${se}(dyCCorner) + ${se}(wC)) / ${se}(uniforms.strides.y);
                let wCPerm = uniforms.filter_dims.y - 1 - wC / uniforms.dilations.y;
                if (dyC < 0.0 || dyC >= ${se}(uniforms.Dy_shape[${v}]) ||
                    fract(dyC) > 0.0 || wCPerm < 0) {
                  continue;
                }
                let idyC: u32 = u32(dyC);
                var inputChannel = groupId * uniforms.input_channels_per_group;
                ${p?`
                var x_offset = ${X.indicesToOffset(`${X.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${f};
                var w_offset = ${G.indicesToOffset(`${G.type.indices}(wRPerm, wCPerm, inputChannel, wOutChannel)`)} / ${I};
                  `:""}
                for (var d2: u32 = 0; d2 < uniforms.input_channels_per_group_int; d2 = d2 + ${p?4:f}) {
                  ${F()}
                  inputChannel = inputChannel + ${p?4:f};
                }
                ${E()}
                wC = wC + uniforms.strides.y - 1;
              }
              wR = wR + uniforms.strides[0] - 1;
            }
            let value = dotProd${a?` + bias[d1 / ${y}]`:""};
            ${J.setByOffset("global_idx","value")};
          `;return`
    ${q.registerUniforms(W).declareVariables(...K,J)}
      ${q.mainStart()}
      ${q.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")};
    ${x}}`};return{name:"ConvTranspose2D",shaderCache:{hint:`${t.cacheKey};${f}${I}${y}${p}${S}`,inputDependencies:h},getRunData:()=>({dispatchGroup:{x:g[0],y:g[1],z:g[2]},outputs:[{dims:r?r(n):n,dataType:e[0].dataType}],programUniforms:N}),getShaderSource:U}}}),Wl,Gl,Fl,Fi,tc,jl,ji,Xl,rc,u_=Se(()=>{"use strict";o_(),oa(),qr(),Wl=(e,t,r,a,n,i)=>(e-1)*t+r+(a-1)*n+1-i,Gl=(e,t,r,a,n)=>{let i=Math.floor(e/2);t==="SAME_UPPER"?(r[a]=i,r[n]=e-i):t==="SAME_LOWER"&&(r[a]=e-i,r[n]=i)},Fl=(e,t,r,a,n,i,s,o,l,c)=>{let f=e.length-2,p=c.length===0;l.length<f&&l.push(...Array(f-l.length).fill(0));let _=e[0],S=t[o?3:1]*n;for(let y=0,I=e.length-f-(o?1:0);y<f;++y,++I){let M=e[I],g=p?M*s[y]:c[y],h=Wl(M,s[y],i[y],t[I],r[y],g);Gl(h,a,i,y,y+f),p&&c.push(s[y]*(M-1)+l[y]+(t[I]-1)*r[y]+1-i[y]-i[y+f])}c.splice(0,0,_),c.splice(o?3:1,0,S)},Fi=(e,t)=>{let r=e.kernelShape.slice();if(e.kernelShape.length===0||e.kernelShape.reduce((p,_)=>p*_,1)===0){r.length=0;for(let p=2;p<t[1].dims.length;++p)r.push(t[1].dims[p])}let a=e.format==="NHWC";r.splice(0,0,t[1].dims[0]),r.splice(a?3:1,0,t[1].dims[1]);let n=e.pads.slice(),i=e.outputShape.slice(),s=e.outputPadding.slice(),o=t[0].dims,l=e.dilations.slice();if(l.reduce((p,_)=>p+_,0)===0){let p=t[0].dims.length-2;l=new Array(p).fill(1)}let c=e.strides.slice();if(c.reduce((p,_)=>p+_,0)===0){let p=t[0].dims.length-2;c=new Array(p).fill(1)}Fl(o,r,l,e.autoPad,e.group,n,c,a,s,i);let f=Object.assign({},e);return Object.assign(f,{kernelShape:r,pads:n,outputPadding:s,outputShape:i,dilations:l,strides:c}),f},tc=e=>{let t=Ys(e),r=e.format,a=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][typeof e.autoPad>"u"?0:e.autoPad],n=e.dilations,i=e.group,s=e.kernelShape,o=e.pads,l=e.strides,c=e.wIsConst(),f=e.outputPadding,p=e.outputShape;return{autoPad:a,format:r,dilations:n,group:i,kernelShape:s,outputPadding:f,outputShape:p,pads:o,strides:l,wIsConst:c,...t,cacheKey:`${e.format};${t.activation};`}},jl=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length!==4&&e[0].dims.length!==3)throw new Error("currently only support 2-dimensional conv");if(e[0].dims.length!==e[1].dims.length)throw new Error("filter does not have same dimension as input");let r=e[0].dims[t.format==="NHWC"?e[0].dims.length-1:1],a=e[1].dims[0];if(r!==a)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");let n=e[1].dims[1]*t.group;if(e.length===3&&(e[2].dims.length!==1||e[2].dims[0]!==n))throw new Error("invalid bias");let i=e[0].dims.length-2;if(t.dilations.reduce((s,o)=>s+o,0)>0&&t.dilations.length!==i)throw new Error(`dilations should be ${i}D`);if(t.strides.reduce((s,o)=>s+o,0)>0&&t.strides.length!==i)throw new Error(`strides should be ${i}D`);if(t.pads.reduce((s,o)=>s+o,0)>0&&t.pads.length!==i*2)throw new Error(`pads should be ${i*2}D`);if(t.outputPadding.length!==i&&t.outputPadding.length!==0)throw new Error(`output_padding should be ${i}D`);if(t.kernelShape.reduce((s,o)=>s+o,0)>0&&t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape");if(t.outputShape.length!==0&&t.outputShape.length!==e[0].dims.length-2)throw new Error("invalid output shape")},ji=(e,t,r,a)=>{let n=e.kernelCustomData.wT??e.compute(rr(t[1],[2,3,0,1]),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=n);let i=[t[0],n];t.length===3&&i.push(t[2]),e.compute(ec(i,r,a),{inputs:i})},Xl=(e,t)=>{let r=t.format==="NHWC",a=[e.inputs[0].reshape(r?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&a.push(e.inputs[2]);let n=t.kernelShape;(n.length===0||n[0]===0)&&(n=[e.inputs[1].dims[2]]);let i=t.dilations;(i.length===0||i[0]===0)&&(i=[1]);let s=t.strides;(s.length===0||s[0]===0)&&(s=[1]);let o=t.pads;o.length===0&&(o=[0,0]),o=[0,o[0],0,o[1]],s=[1].concat(s),i=[1].concat(i),n=[1].concat(n);let l=t.outputPadding;l=[0].concat(l);let c=Fi({...t,pads:o,strides:s,dilations:i,kernelShape:n,outputPadding:l},a);ji(e,a,c,f=>r?[f[0],f[2],f[3]]:[f[0],f[1],f[3]])},rc=(e,t)=>{if(jl(e.inputs,t),e.inputs[0].dims.length===3)Xl(e,t);else{let r=Fi(t,e.inputs);ji(e,e.inputs,r)}}}),Kl,ac,nc,l_=Se(()=>{"use strict";Qe(),tt(),At(),rt(),Kl=(e,t,r,a)=>{let n=pe.size(t),i=t.length,s=be("input",e,i),o=He("output",e,i),l=r.dataType===6?r.getInt32Array()[0]:Number(r.getBigInt64Array()[0]),c=pe.normalizeAxis(l,i),f=p=>{let _=` i32(${s.indicesGet("inputIndices","uniforms.axis")}) `,S=Ue("uniforms.input_shape","uniforms.axis",i),y=a.reverse?_+(a.exclusive?" + 1":""):"0",I=a.reverse?S:_+(a.exclusive?"":" + 1");return`
                ${p.registerUniform("outputSize","u32").registerUniform("axis","u32").declareVariables(s,o)}
                ${p.mainStart()}
                  ${p.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
                  var inputIndices = ${o.offsetToIndices("global_idx")};
                  var sum = ${o.type.value}(0);
                  let first : i32 = ${y};
                  let last : i32 = ${I};
                  for (var i : i32 = first; i < last; i++) {
                    ${s.indicesSet("inputIndices","uniforms.axis","u32(i)")};
                    sum = sum + ${s.getByIndices("inputIndices")};
                  }
                  ${o.setByOffset("global_idx","sum")};
                }`};return{name:"CumSum",shaderCache:{hint:a.cacheKey,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:t,dataType:e}],dispatchGroup:{x:Math.ceil(n/64)},programUniforms:[{type:12,data:n},{type:12,data:c},...Fe(t,t)]}),getShaderSource:f}},ac=(e,t)=>{let r=e.inputs[0].dims,a=e.inputs[0].dataType,n=e.inputs[1];e.compute(Kl(a,r,n,t),{inputs:[0]})},nc=e=>{let t=e.exclusive===1,r=e.reverse===1;return _t({exclusive:t,reverse:r})}}),Yl,Zl,Ql,ic,sc,d_=Se(()=>{"use strict";Qe(),tt(),At(),rt(),Yl=e=>{if(!e||e.length!==1)throw new Error("DepthToSpace requires 1 input.");if(e[0].dims.length!==4)throw new Error("DepthToSpace requires 4D input.")},Zl=(e,t,r,a)=>{let n=[];n.push(`fn perm(i: ${a.type.indices}) -> ${r.type.indices} {
    var a: ${r.type.indices};`);for(let i=0;i<t;++i)n.push(r.indicesSet("a",e[i],`i[${i}]`));return n.push("return a;}"),n.join(`
`)},Ql=(e,t)=>{let r,a,n,i,s,o,l=t.format==="NHWC",c=t.blocksize,f=t.mode==="DCR";l?([r,a,n,i]=e.dims,s=f?[r,a,n,c,c,i/c**2]:[r,a,n,i/c**2,c,c],o=f?[0,1,3,2,4,5]:[0,1,4,2,5,3]):([r,a,n,i]=[e.dims[0],e.dims[2],e.dims[3],e.dims[1]],s=f?[r,c,c,i/c**2,a,n]:[r,i/c**2,c,c,a,n],o=f?[0,3,4,1,5,2]:[0,1,4,2,5,3]);let p=e.reshape(s),_=p.dims.length,S=e.dataType,y=be("a",S,_),I=He("output",S,_),M=g=>`
  ${g.registerUniform("output_size","u32").declareVariables(y,I)}

  ${Zl(o,_,y,I)}

  ${g.mainStart()}
    ${g.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${I.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${I.setByOffset("global_idx",y.getByIndices("aIndices"))}
  }`;return{name:"DepthToSpace",shaderCache:{hint:`${e.dims};${t.blocksize};${t.mode}`,inputDependencies:["rank"]},getRunData:g=>{let h=l?[r,a*c,n*c,i/c**2]:[r,i/c**2,a*c,n*c],b=pe.size(h),w=p.dims,d=pe.sortBasedOnPerm(w,o);return{outputs:[{dims:h,dataType:g[0].dataType}],dispatchGroup:{x:Math.ceil(b/64)},programUniforms:[{type:12,data:b},...Fe(w,d)]}},getShaderSource:M}},ic=(e,t)=>{Yl(e.inputs),e.compute(Ql(e.inputs[0],t))},sc=e=>_t({blocksize:e.blocksize,mode:e.mode,format:e.format})}),Mn,Ga,Xi,Jl,e1,t1,r1,Ki,a1,oc,uc,p_=Se(()=>{"use strict";Qe(),tt(),At(),rt(),Mn="[a-zA-Z]|\\.\\.\\.",Ga="("+Mn+")+",Xi="^"+Ga+"$",Jl="("+Ga+",)*"+Ga,e1="^"+Jl+"$",t1=class{constructor(e=-1){this.symbolToIndices=new Map,this.inputIndex=e}addSymbol(e,t){let r=this.symbolToIndices.get(e);r===void 0?r=[t]:r.push(t),this.symbolToIndices.set(e,r)}},r1=class{constructor(e,t){this.equation=t,this.hasEllipsis=!1,this.symbolToInfo=new Map,this.lhs=new Array,this.outputDims=[];let[r,a]=t.includes("->")?t.split("->",2):[t,""];if(!r.match(RegExp(e1)))throw new Error("Invalid LHS term");if(r.split(",").forEach((n,i)=>{let s=e[i].dims.slice();if(!n.match(RegExp(Xi)))throw new Error("Invalid LHS term");let o=this.processTerm(n,!0,s,i);this.lhs.push(o)}),a==="")a+=[...this.symbolToInfo.entries()].filter(([n,i])=>i.count===1||n==="...").map(([n])=>n).join("");else if(!a.match(RegExp(Ga)))throw new Error("Invalid RHS");a.match(RegExp(Mn,"g"))?.forEach(n=>{if(n==="...")this.outputDims=this.outputDims.concat(this.ellipsisDims);else{let i=this.symbolToInfo.get(n);if(i===void 0)throw new Error("Invalid RHS symbol");this.outputDims.push(i.dimValue)}}),this.rhs=this.processTerm(a,!1,this.outputDims)}addSymbol(e,t,r){let a=this.symbolToInfo.get(e);if(a!==void 0){if(a.dimValue!==t&&a.count!==1)throw new Error("Dimension mismatch");a.count++,a.inputIndices.push(r)}else a={count:1,dimValue:t,inputIndices:[r]};this.symbolToInfo.set(e,a)}processTerm(e,t,r,a=-1){let n=r.length,i=!1,s=[],o=0;if(!e.match(RegExp(Xi))&&!t&&e!=="")throw new Error("Invalid LHS term");let l=e.match(RegExp(Mn,"g")),c=new t1(a);return l?.forEach((f,p)=>{if(f==="..."){if(i)throw new Error("Only one ellipsis is allowed per input term");i=!0;let _=n-l.length+1;if(_<0)throw new Error("Ellipsis out of bounds");if(s=r.slice(o,o+_),this.hasEllipsis){if(this.ellipsisDims.length!==s.length||this.ellipsisDims.toString()!==s.toString())throw new Error("Ellipsis dimensions mismatch")}else if(t)this.hasEllipsis=!0,this.ellipsisDims=s;else throw new Error("Ellipsis must be specified in the LHS");for(let S=0;S<s.length;S++){let y=String.fromCharCode(48+S);c.addSymbol(y,p+S),this.addSymbol(y,r[o++],a)}}else c.addSymbol(f,p+(this.hasEllipsis?this.ellipsisDims.length-1:0)),this.addSymbol(f,r[o++],a)}),c}},Ki=e=>e+"_max",a1=(e,t,r,a)=>{let n=e.map(c=>c.length).map((c,f)=>be(`input${f}`,t,c)),i=pe.size(a),s=He("output",t,a.length),o=[...r.symbolToInfo.keys()].filter(c=>!r.rhs.symbolToIndices.has(c)),l=c=>{let f=[],p="var prod = 1.0;",_="var sum = 0.0;",S="sum += prod;",y=[],I=[],M=[],g=[],h=r.symbolToInfo.size===r.rhs.symbolToIndices.size;r.symbolToInfo.forEach((w,d)=>{if(r.rhs.symbolToIndices.has(d)){let $=r.rhs.symbolToIndices.get(d)?.[0];$!==void 0&&r.lhs.forEach((R,N)=>{if(w.inputIndices.includes(N)){let U=R.symbolToIndices.get(d);if(U===void 0)throw new Error("Invalid symbol error");U.forEach(q=>{f.push(`${n[N].indicesSet(`input${N}Indices`,q,s.indicesGet("outputIndices",$))}`)})}})}else r.lhs.forEach(($,R)=>{if(w.inputIndices.includes(R)){let N=$.symbolToIndices.get(d);if(N===void 0)throw new Error("Invalid symbol error");N.forEach(U=>{y.push(`${n[R].indicesSet(`input${R}Indices`,U,`${d}`)}`)}),g.push(`prod *= ${n[R].getByIndices(`input${R}Indices`)};`)}}),I.push(`for(var ${d}: u32 = 0; ${d} < uniforms.${Ki(d)}; ${d}++) {`),M.push("}")});let b=h?[...f,`let sum = ${n.map((w,d)=>w.getByIndices(`input${d}Indices`)).join(" * ")};`]:[...f,_,...I,...y,p,...g,S,...M];return`
            ${c.registerUniforms(o.map(w=>({name:`${Ki(w)}`,type:"u32"}))).registerUniform("outputSize","u32").declareVariables(...n,s)}

            ${c.mainStart()}
            ${c.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
            var outputIndices = ${s.offsetToIndices("global_idx")};
            ${n.map((w,d)=>`var input${d}Indices: ${n[d].type.indices};`).join(`
`)}
            ${b.join(`
`)};
            ${s.setByOffset("global_idx","sum")};
          }`};return{name:"Einsum",shaderCache:{hint:r.equation,inputDependencies:e.map(()=>"rank")},getRunData:()=>{let c=o.filter(p=>r.symbolToInfo.has(p)).map(p=>({type:12,data:r.symbolToInfo.get(p)?.dimValue||0}));c.push({type:12,data:i});let f=e.map((p,_)=>[...Fe(p)]).reduce((p,_)=>p.concat(_),c);return f.push(...Fe(a)),{outputs:[{dims:a,dataType:t}],dispatchGroup:{x:Math.ceil(i/64)},programUniforms:f}},getShaderSource:l}},oc=(e,t)=>{let r=new r1(e.inputs,t.equation),a=r.outputDims,n=e.inputs.map((i,s)=>i.dims);e.compute(a1(n,e.inputs[0].dataType,r,a))},uc=e=>{let t=e.equation.replace(/\s+/g,"");return _t({equation:t})}}),n1,Yi,i1,s1,lc,f_=Se(()=>{"use strict";Qe(),tt(),rt(),n1=e=>{if(!e||e.length!==2)throw new Error("Expand requires 2 input.");let t=e[0].dims,r=Array.from(e[1].getBigInt64Array(),Number),a=r.length<t.length?0:r.length-t.length,n=t.length<r.length?0:t.length-r.length;for(;a<r.length&&n<t.length;++a,++n)if(r[a]!==t[n]&&r[a]!==1&&t[n]!==1)throw new Error("Expand requires shape to be broadcastable to input")},Yi=(e,t)=>{let r=e.length-t.length,a=[];for(let n=0;n<r;++n)a.push(e[n]);for(let n=0;n<t.length;++n)a.push(t[n]===1?e[n+r]:t[n]);return a},i1=(e,t)=>e.length>t.length?Yi(e,t):Yi(t,e),s1=e=>{let t=e[0].dims,r=Array.from(e[1].getBigInt64Array(),Number),a=i1(t,r),n=e[0].dataType,i=n===9||pe.size(t)===1,s=n===9||t.length>0&&t[t.length-1]%4===0?4:1,o=i||a.length>0&&a[a.length-1]%4===0?4:1,l=Math.ceil(pe.size(a)/o),c=p=>{let _=be("input",n,t.length,s),S=He("output",n,a.length,o),y;if(n===9){let I=(M,g,h="")=>`
          let outputIndices${g} = ${S.offsetToIndices(`outputOffset + ${g}u`)};
          let offset${g} = ${_.broadcastedIndicesToOffset(`outputIndices${g}`,S)};
          let index${g} = offset${g} / 4u;
          let component${g} = offset${g} % 4u;
          ${M}[${g}] = ${h}(${_.getByOffset(`index${g}`)}[component${g}]);
        `;y=`
        let outputOffset = global_idx * ${o};
        var data = vec4<u32>(0);
        ${I("data",0,"u32")}
        ${I("data",1,"u32")}
        ${I("data",2,"u32")}
        ${I("data",3,"u32")}
        ${S.setByOffset("global_idx","data")}
      }`}else y=`
        let outputIndices = ${S.offsetToIndices(`global_idx * ${o}`)};
        let inputOffset = ${_.broadcastedIndicesToOffset("outputIndices",S)};
        let data = ${S.type.value}(${_.getByOffset(`inputOffset / ${s}`)});
        ${S.setByOffset("global_idx","data")}
      }`;return`
    ${p.registerUniform("vec_size","u32").declareVariables(_,S)}
    ${p.mainStart()}
    ${p.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
    ${y}`},f=[{type:12,data:l},...Fe(t,a)];return{name:"Expand",shaderCache:{hint:`${a.length};${s}${o}`,inputDependencies:["rank"]},getShaderSource:c,getRunData:()=>({outputs:[{dims:a,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(l/64)},programUniforms:f})}},lc=e=>{n1(e.inputs),e.compute(s1(e.inputs),{inputs:[0]})}}),o1,dc,c_=Se(()=>{"use strict";Qe(),tt(),rt(),Ks(),o1=e=>{let t=e[0].dataType,r=pe.size(e[0].dims),a=pe.size(e[1].dims),n=a%4===0,i=s=>{let o=be("x",t,[1],4),l=be("bias",t,[1],4),c=He("y",t,[1],4),f=[{name:"output_vec_size",type:"u32"},{name:"bias_size",type:"u32"}],p=S=>`
      let bias${S}_offset: u32 = (global_idx * 4 + ${S}) % uniforms.bias_size;
      let bias${S} = ${l.getByOffset(`bias${S}_offset / 4`)}[bias${S}_offset % 4];`,_=n?`
      let bias = ${l.getByOffset("global_idx % (uniforms.bias_size / 4)")};`:`${p(0)}${p(1)}${p(2)}${p(3)}
      let bias = ${o.type.value}(bias0, bias1, bias2, bias3);`;return`${s.registerUniforms(f).declareVariables(o,l,c)}

    ${ks(Wt(t))}

    ${s.mainStart(xa)}
      ${s.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_vec_size")}

      let x = ${o.getByOffset("global_idx")};
      ${_}
      let x_in = x + bias;
      ${c.setByOffset("global_idx",Ts("x_in"))}
    }`};return{name:"FastGeluWithBias",shaderCache:{hint:`${n}`,inputDependencies:["type","type"]},getShaderSource:i,getRunData:s=>({outputs:[{dims:s[0].dims,dataType:s[0].dataType}],programUniforms:[{type:12,data:Math.ceil(r/4)},{type:12,data:a}],dispatchGroup:{x:Math.ceil(r/xa/4)}})}},dc=e=>{e.inputs.length<2||pe.size(e.inputs[1].dims)===0?Bf(e):e.compute(o1(e.inputs))}}),u1,l1,pc,fc,h_=Se(()=>{"use strict";Qe(),tt(),At(),rt(),u1=e=>{if(!e||e.length!==2)throw new Error("Gather requires 2 inputs.")},l1=(e,t)=>{let r=e[0].dims,a=e[1].dims,n=r.length,i=pe.normalizeAxis(t.axis,n),s=r.slice(0);s.splice(i,1,...a);let o=r[i],l=e[0].dataType===9?4:1,c=Math.ceil(pe.size(s)/l),f=[{type:12,data:c},{type:6,data:o},{type:12,data:i},...Fe(e[0].dims,e[1].dims,s)],p=_=>{let S=be("data",e[0].dataType,e[0].dims.length,l),y=be("inputIndices",e[1].dataType,e[1].dims.length),I=He("output",e[0].dataType,s.length,l),M=h=>{let b=a.length,w=`var indicesIndices${h}  = ${y.type.indices}(0);`;for(let d=0;d<b;d++)w+=`${b>1?`indicesIndices${h}[${d}]`:`indicesIndices${h}`} = ${s.length>1?`outputIndices${h}[uniforms.axis + ${d}]`:`outputIndices${h}`};`;w+=`
          var idx${h} = ${y.getByIndices(`indicesIndices${h}`)};
          if (idx${h} < 0) {
            idx${h} = idx${h} + uniforms.axisDimLimit;
          }
          var dataIndices${h} : ${S.type.indices};
        `;for(let d=0,$=0;d<n;d++)d===i?(w+=`${n>1?`dataIndices${h}[${d}]`:`dataIndices${h}`} = u32(idx${h});`,$+=b):(w+=`${n>1?`dataIndices${h}[${d}]`:`dataIndices${h}`} = ${s.length>1?`outputIndices${h}[${$}]`:`outputIndices${h}`};`,$++);return w},g;if(e[0].dataType===9){let h=(b,w,d="")=>`
          let outputIndices${w} = ${I.offsetToIndices(`outputOffset + ${w}u`)};
          ${M(w)};
          let offset${w} = ${S.indicesToOffset(`dataIndices${w}`)};
          let index${w} = offset${w} / 4u;
          let component${w} = offset${w} % 4u;
          ${b}[${w}] = ${d}(${S.getByOffset(`index${w}`)}[component${w}]);
        `;g=`
        let outputOffset = global_idx * ${l};
        var value = vec4<u32>(0);
        ${h("value",0,"u32")}
        ${h("value",1,"u32")}
        ${h("value",2,"u32")}
        ${h("value",3,"u32")}
        ${I.setByOffset("global_idx","value")}
      `}else g=`
      let outputIndices = ${I.offsetToIndices("global_idx")};
      ${M("")};
      let value = ${S.getByIndices("dataIndices")};
      ${I.setByOffset("global_idx","value")};
      `;return`
      ${_.registerUniform("outputSize","u32").registerUniform("axisDimLimit","i32").registerUniform("axis","u32").declareVariables(S,y,I)}
      ${_.mainStart()}
        ${_.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        ${g}
      }`};return{name:"Gather",shaderCache:{hint:t.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:s,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(c/64)},programUniforms:f}),getShaderSource:p}},pc=e=>_t({axis:e.axis}),fc=(e,t)=>{let r=e.inputs;u1(r),e.compute(l1(e.inputs,t))}}),d1,cc,hc,__=Se(()=>{"use strict";Qe(),tt(),rt(),d1=(e,t,r,a,n,i,s,o,l)=>{let c=[{type:12,data:i},{type:12,data:a},{type:12,data:n},{type:12,data:r},{type:12,data:s},{type:12,data:o},{type:12,data:l}],f=[i];c.push(...Fe(t.dims,f));let p=_=>{let S=be("indices_data",t.dataType,t.dims.length),y=He("input_slice_offsets_data",12,1,1),I=[S,y],M=[{name:"output_size",type:"u32"},{name:"batch_dims",type:"u32"},{name:"input_dims",type:"u32",length:n.length},{name:"sizes_from_slice_dims_data",type:"u32",length:r.length},{name:"num_slices_per_batch",type:"u32"},{name:"input_batch_stride",type:"u32"},{name:"num_slice_dims",type:"u32"}];return`
  ${_.registerUniforms(M).declareVariables(...I)}
  ${_.mainStart()}
    ${_.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let batch_idx = global_idx / uniforms.num_slices_per_batch;
    let base_offset = batch_idx * uniforms.input_batch_stride;

    let slice_indices_base_offset = global_idx * uniforms.num_slice_dims;
    var relative_slice_offset = 0;
    for (var dim_idx = 0u; dim_idx < uniforms.num_slice_dims; dim_idx ++) {
      var index = i32(indices_data[dim_idx + slice_indices_base_offset].x);
      let input_dim_idx = uniforms.batch_dims + dim_idx;
      if (index < 0) {
        ${n.length===1?"index += i32(uniforms.input_dims);":"index += i32(uniforms.input_dims[input_dim_idx]);"}
      }
      ${r.length===1?"relative_slice_offset += index * i32(uniforms.sizes_from_slice_dims_data);":"relative_slice_offset += index * i32(uniforms.sizes_from_slice_dims_data[dim_idx]);"}
    }

    input_slice_offsets_data[global_idx] =  base_offset + u32(relative_slice_offset);
  }`};return e.compute({name:"computeSliceOffsets",shaderCache:{hint:`${n.length}_${r.length}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:f,dataType:e.inputs[1].dataType}],dispatchGroup:{x:Math.ceil(i/64)},programUniforms:c}),getShaderSource:p},{inputs:[t],outputs:[-1]})[0]},cc=(e,t)=>{let r=e.inputs,a=r[0].dims,n=r[0].dataType,i=r[1].dims,s=i[i.length-1],o=pe.sizeToDimension(i,i.length-1),l=pe.sizeFromDimension(a,t.batchDims+s),c=pe.sizeToDimension(a,t.batchDims),f=pe.sizeFromDimension(a,t.batchDims),p=o/c,_=new Array(s),S=l;for(let w=0;w<s;++w)_[s-1-w]=S,S*=a[t.batchDims+s-1-w];let y=d1(e,r[1],_,t.batchDims,a,o,p,f,s),I=t.batchDims+s;if(I>a.length)throw new Error("last dimension of indices must not be larger than rank of input tensor");let M=i.slice(0,-1).concat(a.slice(I)),g=pe.size(M),h=[{type:12,data:g},{type:12,data:l},...Fe(r[0].dims,y.dims,M)],b=w=>{let d=be("data",r[0].dataType,r[0].dims.length),$=be("slice_offsets",12,y.dims.length),R=He("output",r[0].dataType,M.length);return`
          ${w.registerUniform("output_size","u32").registerUniform("slice_size","u32").declareVariables(d,$,R)}
            ${w.mainStart()}
            ${w.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let slice_offset = slice_offsets[global_idx / uniforms.slice_size];
          output[global_idx] = data[u32(slice_offset) + global_idx % uniforms.slice_size];
        }`};e.compute({name:"GatherND",shaderCache:{hint:t.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:M,dataType:n}],dispatchGroup:{x:Math.ceil(g/64)},programUniforms:h}),getShaderSource:b},{inputs:[r[0],y]})},hc=e=>({batchDims:e.batch_dims,cacheKey:""})}),p1,f1,_c,mc,m_=Se(()=>{"use strict";Qe(),tt(),At(),rt(),p1=(e,t)=>{if(e.length<3||e.length>4)throw new Error("GatherBlockQuantized requires 3 or 4 inputs.");let r=pe.normalizeAxis(t.quantizeAxis,e[0].dims.length),a=t.blockSize,n=e[0],i=e[2],s=e.length===4?e[3]:void 0;if(i.dims.length!==n.dims.length||!n.dims.map((o,l)=>l===r?Math.ceil(o/a)===i.dims[l]:o===i.dims[l]).reduce((o,l)=>o&&l,!0))throw new Error("Scales must have the same rank as the input tensor and the dims should match except on gatherAxis.");if(s){if(s.dataType!==n.dataType)throw new Error("Zero point must have the same data type as the input tensor.");if(s.dims.length!==i.dims.length||!s.dims.map((o,l)=>o===i.dims[l]).reduce((o,l)=>o&&l,!0))throw new Error("Zero point must have the same rank as the input tensor and the dims should match except on quantizeAxis.")}},f1=(e,t)=>{let r=e[0].dims,a=e[1].dims,n=r.length,i=pe.normalizeAxis(t.gatherAxis,n),s=pe.normalizeAxis(t.quantizeAxis,n),o=r.slice(0);o.splice(i,1,...a);let l=pe.size(o),c=e[2].dataType,f=e[0].dataType===22,p=[{type:12,data:l},{type:12,data:s},{type:12,data:i},{type:12,data:t.blockSize},...Fe(...e.map((S,y)=>S.dims),o)],_=S=>{let y=be("data",e[0].dataType,e[0].dims.length),I=be("inputIndices",e[1].dataType,e[1].dims.length),M=be("scales",e[2].dataType,e[2].dims.length),g=e.length>3?be("zeroPoint",e[3].dataType,e[3].dims.length):void 0,h=He("output",c,o.length),b=[y,I,M];g&&b.push(g);let w=[{name:"output_size",type:"u32"},{name:"quantize_axis",type:"u32"},{name:"gather_axis",type:"u32"},{name:"block_size",type:"u32"}];return`
        ${S.registerUniforms(w).declareVariables(...b,h)}
        ${S.mainStart()}
        let output_indices = ${h.offsetToIndices("global_idx")};
        var indices_indices = ${I.type.indices}(0);
        ${a.length>1?`
          for (var i: u32 = 0; i < ${a.length}; i++) {
            let index = ${h.indicesGet("output_indices","uniforms.gather_axis + i")};
            ${I.indicesSet("indices_indices","i","index")};
          }`:`indices_indices = ${h.indicesGet("output_indices","uniforms.gather_axis")};`};
        var data_indices = ${y.type.indices}(0);
        for (var i: u32 = 0; i < uniforms.gather_axis; i++) {
          let index = ${h.indicesGet("output_indices","i")};
          ${y.indicesSet("data_indices","i","index")};
        }
        var index_from_indices = ${I.getByIndices("indices_indices")};
        if (index_from_indices < 0) {
          index_from_indices += ${r[i]};
        }
        ${y.indicesSet("data_indices","uniforms.gather_axis","u32(index_from_indices)")};
        for (var i = uniforms.gather_axis + 1; i < ${o.length}; i++) {
          let index = ${h.indicesGet("output_indices",`i + ${a.length} - 1`)};
          ${y.indicesSet("data_indices","i","index")};
        }
        let data_offset = ${y.indicesToOffset("data_indices")};
        let data_index = data_offset % 8;
        // Convert 4-bit packed data to 8-bit packed data.
        let packed_4bit_quantized_data = ${y.getByOffset("data_offset / 8")};
        let packed_8bit_quantized_data = (packed_4bit_quantized_data >> (4 * (data_index % 2))) & 0x0f0f0f0f;
        let quantized_data_vec = ${f?"unpack4xI8":"unpack4xU8"}(u32(packed_8bit_quantized_data));
        let quantized_data = quantized_data_vec[data_index / 2];
        var scale_indices = data_indices;
        let quantize_axis_index = ${M.indicesGet("data_indices","uniforms.quantize_axis")} / uniforms.block_size;
        ${M.indicesSet("scale_indices","uniforms.quantize_axis","quantize_axis_index")};
        var scale = ${M.getByIndices("scale_indices")};
        ${g?`
              let zero_point_indices = scale_indices;
              let zero_point_offset = ${g.indicesToOffset("zero_point_indices")};
              let zero_point_index = zero_point_offset % 8;
              let packed_4bit_zero_points = ${g.getByOffset("zero_point_offset / 8")};
              let packed_8bit_zero_points = (packed_4bit_zero_points >> (4 * (zero_point_index % 2))) & 0x0f0f0f0f;
              let zero_point_vec = ${f?"unpack4xI8":"unpack4xU8"}(u32(packed_8bit_zero_points));
              let zero_point = zero_point_vec[zero_point_index / 2];`:"var zero_point = 0"};
        let dequantized_data = ${Wt(c)}(quantized_data - zero_point) * scale;
        ${h.setByOffset("global_idx","dequantized_data")};
    }`};return{name:"GatherBlockQuantized",shaderCache:{hint:`${t.cacheKey};${e.filter((S,y)=>y!==1).map(S=>S.dims.join("_")).join(";")}`,inputDependencies:Array.from({length:e.length},(S,y)=>"rank")},getRunData:()=>({outputs:[{dims:o,dataType:c}],dispatchGroup:{x:Math.ceil(l/64)},programUniforms:p}),getShaderSource:_}},_c=(e,t)=>{let r=e.inputs;p1(r,t),e.compute(f1(e.inputs,t))},mc=e=>_t({blockSize:e.blockSize,gatherAxis:e.gatherAxis,quantizeAxis:e.quantizeAxis})}),c1,h1,gc,bc,g_=Se(()=>{"use strict";Qe(),tt(),At(),rt(),c1=e=>{if(!e||e.length!==2)throw new Error("GatherElements requires 2 inputs.");if(e[0].dims.length<1)throw new Error("GatherElements requires that the data input be rank >= 1.");if(e[0].dims.length!==e[1].dims.length)throw new Error(`GatherElements requires that the data input and
                     indices input tensors be of same rank.`)},h1=(e,t)=>{let r=e[0].dims,a=e[0].dataType,n=r.length,i=e[1].dims,s=e[1].dataType,o=pe.normalizeAxis(t.axis,n),l=r[o],c=i.slice(0),f=pe.size(c),p=be("input",a,n),_=be("indicesInput",s,i.length),S=He("output",a,c.length),y=[{type:12,data:f},{type:6,data:l},{type:12,data:o}];return y.push(...Fe(r,i,c)),{name:"GatherElements",shaderCache:{inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:c,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(f/64)},programUniforms:y}),getShaderSource:I=>`
      ${I.registerUniform("outputSize","u32").registerUniform("axisDimLimit","i32").registerUniform("axis","u32").declareVariables(p,_,S)}
      ${I.mainStart()}
      ${I.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

      let outputIndices = ${S.offsetToIndices("global_idx")};

      var idx = ${_.getByOffset("global_idx")};
      if (idx < 0) {
        idx = idx + uniforms.axisDimLimit;
      }
      var inputIndices = ${p.type.indices}(outputIndices);
      ${p.indicesSet("inputIndices","uniforms.axis","u32(idx)")};
      let value = ${p.getByIndices("inputIndices")};

      ${S.setByOffset("global_idx","value")};
  }`}},gc=e=>_t({axis:e.axis}),bc=(e,t)=>{let r=e.inputs;c1(r),e.compute(h1(e.inputs,t))}}),_1,m1,yc,wc,b_=Se(()=>{"use strict";Qe(),tt(),rt(),_1=e=>{if(!e)throw new Error("Input is missing");if(e.length<2||e.length>3)throw new Error("Invaid input number.");if(e.length===3&&e[2].dims.length>2)throw new Error("Invalid input shape of C");if(e[0].dataType!==e[1].dataType||e.length===3&&e[0].dataType!==e[2].dataType)throw new Error("Input types are mismatched")},m1=(e,t)=>{let r=e[0].dims.slice(),a=e[1].dims.slice(),[n,i,s]=mp.getShapeOfGemmResult(r,t.transA,a,t.transB,e.length===3?e[2].dims:void 0),o=[n,i];if(!o)throw new Error("Can't use gemm on the given tensors");let l=16,c=Math.ceil(i/l),f=Math.ceil(n/l),p=!0,_=pe.size(o),S=[{type:12,data:p?c:_},{type:12,data:n},{type:12,data:i},{type:12,data:s},{type:1,data:t.alpha},{type:1,data:t.beta}],y=["type","type"];e.length===3&&(S.push(...Fe(e[2].dims)),y.push("rank")),S.push(...Fe(o));let I=g=>{let h="";t.transA&&t.transB?h="value += a[k * uniforms.M + m] * b[n * uniforms.K + k];":t.transA&&!t.transB?h="value += a[k * uniforms.M + m] * b[k * uniforms.N + n];":!t.transA&&t.transB?h="value += a[m * uniforms.K + k] * b[n * uniforms.K + k];":!t.transA&&!t.transB&&(h="value += a[m * uniforms.K + k] * b[k * uniforms.N + n];");let b=t.alpha===1?"":"value *= uniforms.alpha;",w=be("a",e[0].dataType,e[0].dims),d=be("b",e[1].dataType,e[1].dims),$=w.type.value,R=null,N=[w,d];e.length===3&&(R=be("c",e[2].dataType,e[2].dims.length),N.push(R));let U=He("output",e[0].dataType,o.length);N.push(U);let q=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"},{name:"alpha",type:"f32"},{name:"beta",type:"f32"}];return`
  ${g.registerUniforms(q).declareVariables(...N)}

  ${g.mainStart()}
    ${g.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let m = global_idx / uniforms.N;
    let n = global_idx % uniforms.N;

    var value = ${$}(0);
    for (var k: u32 = 0u; k < uniforms.K; k++) {
      ${h}
    }

    ${b}
    ${R!=null?`let cOffset = ${R.broadcastedIndicesToOffset("vec2(m, n)",U)}; value += ${$}(uniforms.beta) * ${R.getByOffset("cOffset")};`:""}
    output[global_idx] = value;
  }`},M=g=>{let h=be("a",e[0].dataType,e[0].dims),b=be("b",e[1].dataType,e[1].dims),w=null,d=[h,b];e.length===3&&(w=be("c",e[2].dataType,e[2].dims.length),d.push(w));let $=He("output",e[0].dataType,o.length);d.push($);let R=[{name:"num_tile_n",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"},{name:"alpha",type:"f32"},{name:"beta",type:"f32"}],N="",U="";t.transA&&t.transB?(U=`
      var col = tile_row_start + local_id.x;
      var row = k_start + local_id.y;
      if (col < uniforms.M && row < uniforms.K) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.M + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${h.type.value}(0);
      }

      col = k_start + local_id.x;
      row = tile_col_start + local_id.y;
      if (col < uniforms.K && row < uniforms.N) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.K + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${b.type.value}(0);
      }
      `,N="value += tile_a[k][local_id.y] * tile_b[local_id.x][k];"):t.transA&&!t.transB?(U=`
      var col = tile_row_start + local_id.x;
      var row = k_start + local_id.y;
      if (col < uniforms.M && row < uniforms.K) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.M + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${h.type.value}(0);
      }

      col = tile_col_start + local_id.x;
      row = k_start + local_id.y;
      if (col < uniforms.N && row < uniforms.K) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.N + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${b.type.value}(0);
      }
      `,N="value += tile_a[k][local_id.y] * tile_b[k][local_id.x];"):!t.transA&&t.transB?(U=`
      var col = k_start + local_id.x;
      var row = tile_row_start + local_id.y;
      if (col < uniforms.K && row < uniforms.M) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.K + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${h.type.value}(0);
      }

      col = k_start + local_id.x;
      row = tile_col_start + local_id.y;
      if (col < uniforms.K && row < uniforms.N) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.K + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${b.type.value}(0);
      }
      `,N="value += tile_a[local_id.y][k] * tile_b[local_id.x][k];"):!t.transA&&!t.transB&&(U=`
      var col = k_start + local_id.x;
      var row = tile_row_start + local_id.y;
      if (col < uniforms.K && row < uniforms.M) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.K + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${h.type.value}(0);
      }

      col = tile_col_start + local_id.x;
      row = k_start + local_id.y;
      if (col < uniforms.N && row < uniforms.K) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.N + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${b.type.value}(0);
      }
      `,N="value += tile_a[local_id.y][k] * tile_b[k][local_id.x];");let q=t.alpha===1?"":"value *= uniforms.alpha;";return`
  ${g.registerUniforms(R).declareVariables(...d)}
  var<workgroup> tile_a: array<array<${h.type.storage}, ${l}>, ${l}>;
  var<workgroup> tile_b: array<array<${b.type.storage}, ${l}>, ${l}>;
  ${g.mainStart([l,l,1])}
    let tile_col_start = (workgroup_index % uniforms.num_tile_n) * ${l};
    let tile_row_start = (workgroup_index / uniforms.num_tile_n) * ${l};
    let num_tiles = (uniforms.K - 1) / ${l} + 1;
    var k_start = 0u;
    var value = ${$.type.value}(0);
    for (var t: u32 = 0u; t < num_tiles; t++) {
      ${U}
      k_start = k_start + ${l};
      workgroupBarrier();

      for (var k: u32 = 0u; k < ${l}; k++) {
        ${N}
      }
      workgroupBarrier();
    }

    ${q}
    let m = tile_row_start + local_id.y;
    let n = tile_col_start + local_id.x;
    ${w!=null?`let cOffset = ${w.broadcastedIndicesToOffset("vec2(m, n)",$)}; value += ${$.type.value}(uniforms.beta) * ${w.getByOffset("cOffset")};`:""}
    if (m < uniforms.M && n < uniforms.N) {
      output[m * uniforms.N + n] = value;
    }
  }`};return p?{name:"GemmShared",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:y},getRunData:()=>({outputs:[{dims:o,dataType:e[0].dataType}],dispatchGroup:{x:c*f},programUniforms:S}),getShaderSource:M}:{name:"Gemm",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:y},getRunData:()=>({outputs:[{dims:o,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(_/64)},programUniforms:S}),getShaderSource:I}},yc=e=>{let t=e.transA,r=e.transB,a=e.alpha,n=e.beta;return{transA:t,transB:r,alpha:a,beta:n,cacheKey:`${e.transA};${e.transB};${e.alpha===1}`}},wc=(e,t)=>{_1(e.inputs),e.compute(m1(e.inputs,t))}}),xr,Br,Yr,Zr,g1,b1,y1,w1,v1,$1,x1,S1,vc,$c,y_=Se(()=>{"use strict";Qe(),tt(),At(),rt(),[xr,Br,Yr,Zr]=[0,1,2,3],g1=e=>{if(e[0].dims.length!==4)throw new Error("only 4-D tensor is supported.");if(e[0].dims.length!==e[1].dims.length)throw new Error("input dimensions must be equal to grid dimensions");if(e[0].dims.length-2!==e[1].dims[e[1].dims.length-1])throw new Error(`last dimension of grid must be equal to ${e[0].dims.length-2}`);if(e[0].dims[0]!==e[1].dims[0])throw new Error("grid batch size must match input batch size")},b1=`
  fn gs_get_cubic_coeffs(x: f32) -> vec4<f32> {
    let cubic_alpha = -0.75f;
    let x_abs = abs(x);
    var coeffs: vec4<f32>;
    coeffs[0] = (((cubic_alpha * (x_abs + 1) - 5 * cubic_alpha) * (x_abs + 1) + 8 * cubic_alpha) * (x_abs + 1) - 4 * cubic_alpha);
    coeffs[1] = (((cubic_alpha + 2) * x_abs - (cubic_alpha + 3)) * x_abs * x_abs + 1);
    coeffs[2] = (((cubic_alpha + 2) * (1 - x_abs) - (cubic_alpha + 3)) * (1 - x_abs) * (1 - x_abs) + 1);
    coeffs[3] = (((cubic_alpha * (2 - x_abs) - 5 * cubic_alpha) * (2 - x_abs) + 8 * cubic_alpha) * (2 - x_abs) - 4 * cubic_alpha);
    return coeffs;
  }
`,y1=e=>`
  fn gs_bicubic_interpolate(p: mat4x4<${e}>, x: f32, y: f32) -> ${e} {
    var v: vec4<f32>;
    var coeffs = gs_get_cubic_coeffs(x);
    for (var i = 0; i < 4; i++) {
      v[i] = coeffs[0] * p[i][0] + coeffs[1] * p[i][1] + coeffs[2] * p[i][2] + coeffs[3] * p[i][3];
    }
    coeffs = gs_get_cubic_coeffs(y);
    let pixel = ${e}(coeffs[0] * v[0] + coeffs[1] * v[1] + coeffs[2] * v[2] + coeffs[3] * v[3]);
    return pixel;
  }
`,w1=e=>`
  fn gs_denormalize(n: f32, length: i32) -> f32 {
    ${e.alignCorners===0?`
    // alignCorners: false => [-1, 1] to [-0.5, length - 0.5]
    return ((n + 1.0) * f32(length) - 1.0) / 2.0;
    `:`
    // alignCorners: true => [-1, 1] to [0, length - 1]
    return (n + 1.0) / 2.0 * (f32(length - 1));
    `}
  }
`,v1=e=>`
  ${e.paddingMode==="reflection"?`
      fn gs_reflect(x: i32, x_min: f32, x_max: f32) -> u32 {
        var dx = 0.0;
        var fx = f32(x);
        let range = x_max - x_min;
        if (fx < x_min) {
          dx = x_min - fx;
          let n = u32(dx / range);
          let r = dx - f32(n) * range;
          if (n % 2 == 0) {
            fx = x_min + r;
          } else {
            fx = x_max - r;
          }
        } else if (fx > x_max) {
          dx = fx - x_max;
          let n = u32(dx / range);
          let r = dx - f32(n) * range;
          if (n % 2 == 0) {
            fx = x_max - r;
          } else {
            fx = x_min + r;
          }
        }
        return u32(fx);
      }`:""}
`,$1=(e,t,r)=>`
  fn pixel_at_grid(r: i32, c: i32, H: i32, W: i32, batch: u32, channel: u32, border: vec4<f32>) -> ${t} {
     var pixel = ${t}(0);
     var indices = vec4<u32>(0);
     indices[${xr}] = batch;
     indices[${Br}] = channel;`+(()=>{switch(r.paddingMode){case"zeros":return`
          if (r >= 0 && r < H && c >=0 && c < W) {
            indices[${Yr}] = u32(r);
            indices[${Zr}] = u32(c);
          } else {
            return ${t}(0);
          }
        `;case"border":return`
          indices[${Yr}] = u32(clamp(r, 0, H - 1));
          indices[${Zr}] = u32(clamp(c, 0, W - 1));
        `;case"reflection":return`
          indices[${Yr}] = gs_reflect(r, border[1], border[3]);
          indices[${Zr}] = gs_reflect(c, border[0], border[2]);
        `;default:throw new Error(`padding mode ${r.paddingMode} is not supported`)}})()+`
    return ${e.getByIndices("indices")};
  }
`,x1=(e,t,r)=>(()=>{switch(r.mode){case"nearest":return`
          let result = pixel_at_grid(i32(round(y)), i32(round(x)), H_in, W_in, indices[${xr}], indices[${Br}], border);
        `;case"bilinear":return`
          let x1 = i32(floor(x));
          let y1 = i32(floor(y));
          let x2 = x1 + 1;
          let y2 = y1 + 1;

          let p11 = pixel_at_grid(y1, x1, H_in, W_in, indices[${xr}], indices[${Br}], border);
          let p12 = pixel_at_grid(y1, x2, H_in, W_in, indices[${xr}], indices[${Br}], border);
          let p21 = pixel_at_grid(y2, x1, H_in, W_in, indices[${xr}], indices[${Br}], border);
          let p22 = pixel_at_grid(y2, x2, H_in, W_in, indices[${xr}], indices[${Br}], border);

          let dx2 = ${t}(f32(x2) - x);
          let dx1 = ${t}(x - f32(x1));
          let dy2 = ${t}(f32(y2) - y);
          let dy1 = ${t}(y - f32(y1));
          let result = dy2 * (dx2 * p11 + dx1 * p12) + dy1 * (dx2 * p21 + dx1 * p22);
        `;case"bicubic":return`
          let x0 = i32(floor(x)) - 1;
          let y0 = i32(floor(y)) - 1;
          var p: mat4x4<${t}>;
          for (var h = 0; h < 4; h++) {
            for (var w = 0; w < 4; w++) {
              p[h][w] = pixel_at_grid(h + y0, w + x0, H_in, W_in, indices[${xr}], indices[${Br}], border);
            }
          }

          let dx = x - f32(x0 + 1);
          let dy = y - f32(y0 + 1);
          let result = gs_bicubic_interpolate(p, dx, dy);
        `;default:throw new Error(`mode ${r.mode} is not supported`)}})()+`${e.setByOffset("global_idx","result")}`,S1=(e,t)=>{let r=be("x",e[0].dataType,e[0].dims.length),a=[e[1].dims[0],e[1].dims[1],e[1].dims[2]],n=be("grid",e[1].dataType,a.length,2),i=[e[0].dims[0],e[0].dims[1],e[1].dims[1],e[1].dims[2]];t.format==="NHWC"&&(i=[e[0].dims[0],e[1].dims[1],e[1].dims[2],e[0].dims[3]],[xr,Br,Yr,Zr]=[0,3,1,2]);let s=He("output",e[0].dataType,i.length),o=r.type.value,l=pe.size(i),c=[{type:12,data:l},...Fe(e[0].dims,a,i)],f=p=>`
  ${p.registerUniform("output_size","u32").declareVariables(r,n,s)}
  ${b1}
  ${y1(o)}
  ${w1(t)}
  ${v1(t)}
  ${$1(r,o,t)}

  ${p.mainStart()}
    ${p.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let H_in = i32(uniforms.x_shape[${Yr}]);
      let W_in = i32(uniforms.x_shape[${Zr}]);

      ${t.alignCorners===0?`
      let x_min = -0.5;
      let x_max = f32(W_in) - 0.5;
      let y_min = -0.5;
      let y_max = f32(H_in) - 0.5;
      `:`
      let x_min = 0.0;
      let x_max = f32(W_in) - 1.0;
      let y_min = 0.0;
      let y_max = f32(H_in) - 1.0;
      `};
      let border = vec4<f32>(x_min, y_min, x_max, y_max);

      let indices = ${s.offsetToIndices("global_idx")};
      var grid_indices = vec3<u32>(indices[${xr}], indices[${Yr}], indices[${Zr}]);
      let nxy = ${n.getByIndices("grid_indices")};
      var x = gs_denormalize(f32(nxy[0]), W_in);
      var y = gs_denormalize(f32(nxy[1]), H_in);

      ${x1(s,o,t)}
  }`;return{name:"GridSample",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:["type","type"]},getRunData:p=>{let _=pe.size(i);return{outputs:[{dims:i,dataType:p[0].dataType}],dispatchGroup:{x:Math.ceil(_/64)},programUniforms:c}},getShaderSource:f}},vc=(e,t)=>{g1(e.inputs),e.compute(S1(e.inputs,t))},$c=e=>_t({alignCorners:e.align_corners,mode:e.mode,paddingMode:e.padding_mode,format:e.format})}),Yt,k1,xc,Zi,T1,Ja,Sc,kc=Se(()=>{"use strict";Qe(),tt(),At(),Gs(),Xs(),rt(),qr(),Yt=(e,t)=>e.length>t&&e[t].dims.length>0?e[t]:void 0,k1=(e,t)=>{let r=e[0],a=Yt(e,1),n=Yt(e,2),i=Yt(e,3),s=Yt(e,4),o=Yt(e,5),l=Yt(e,6),c=Yt(e,7);if(r.dims.length!==3&&r.dims.length!==5)throw new Error("Input query is expected to have 3 or 5 dimensions");let f=r.dims[0],p=r.dims[1],_=r.dims.length===3?r.dims[2]:t.numHeads*r.dims[4],S=p,y=0,I=0,M=Math.floor(_/t.numHeads);if(l&&c&&pe.size(l.dims)&&pe.size(c.dims)){if(l.dims.length!==4)throw new Error('Input "past_key" is expected to have 4 dimensions');if(l.dims[0]!==f||l.dims[1]!==t.numHeads||l.dims[3]!==M)throw new Error('Input "past_key" shape (batch_size, num_heads, past_sequence_length, head_size)');if(c.dims[0]!==f||c.dims[1]!==t.numHeads||c.dims[3]!==M)throw new Error('Input "past_value" shape (batch_size, num_heads, past_sequence_length, head_size)');if(l.dims[2]!==c.dims[2])throw new Error('Input "past_key" and "past_value" shall have same dim 2 (past_sequence_length)');if(c.dims.length!==4)throw new Error('Input "past_value" is expected to have 4 dimensions');y=l.dims[2],I=l.dims[2]}else if(l&&pe.size(l.dims)||c&&pe.size(c.dims))throw new Error('Input "past_key" and "past_value" shall be both present or both absent');let g;if(a&&pe.size(a.dims)>0){if(r.dims.length!==3)throw new Error('Input "query" is expected to have 3 dimensions when key is given');if(a.dims.length<3||a.dims.length>5)throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(r.dims[0]!==a.dims[0])throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');if(a.dims.length===3){if(a.dims[2]!==r.dims[2])throw new Error('Input "query" and "key" shall have same dim 2 (hidden_size)');g=2,S=a.dims[1]}else if(a.dims.length===5){if(a.dims[2]!==t.numHeads||a.dims[3]!==2||a.dims[4]!==M)throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(n)throw new Error('Expect "value" be none when "key" has packed kv format.');g=5,S=a.dims[1]}else{if(a.dims[1]!==t.numHeads||a.dims[3]!==M)throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');g=0,S=a.dims[2]}}else{if(r.dims.length!==5)throw new Error('Input "query" is expected to have 5 dimensions when key is empty');if(r.dims[2]!==t.numHeads||r.dims[3]!==3)throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');g=3}if(i&&pe.size(i.dims)>0){if(i.dims.length!==1)throw new Error('Input "bias" is expected to have 1 dimension');if(a&&a.dims.length===5&&a.dims[3]===2)throw new Error("bias is not allowed for packed kv.")}let h=y+S,b=0;if(s&&pe.size(s.dims)>0){b=8;let R=s.dims;throw R.length===1?R[0]===f?b=1:R[0]===3*f+2&&(b=3):R.length===2&&R[0]===f&&R[1]===h&&(b=5),b===8?new Error('Input "key_padding_mask" shape shall be (batch_size) or (batch_size, total_sequence_length)'):new Error("Mask not supported")}let w=!1,d=_;if(n&&pe.size(n.dims)>0){if(n.dims.length!==3&&n.dims.length!==4)throw new Error('Input "value" is expected to have 3 or 4 dimensions');if(r.dims[0]!==n.dims[0])throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(n.dims.length===3){if(S!==n.dims[1])throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');d=n.dims[2]}else{if(S!==n.dims[2])throw new Error('Input "key" and "value" shall have the same dim 2 (kv_sequence_length)');d=n.dims[1]*n.dims[3],w=!0}}let $=!1;if(s&&pe.size(s.dims)>0)throw new Error("Key padding mask is not supported");if(o&&pe.size(o.dims)>0){if(o.dims.length!==4)throw new Error('Input "attention_bias" is expected to have 4 dimensions');if(o.dims[0]!==f||o.dims[1]!==t.numHeads||o.dims[2]!==p||o.dims[3]!==h)throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:f,sequenceLength:p,pastSequenceLength:y,kvSequenceLength:S,totalSequenceLength:h,maxSequenceLength:I,inputHiddenSize:0,hiddenSize:_,vHiddenSize:d,headSize:M,vHeadSize:Math.floor(d/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:b,scale:t.scale,broadcastResPosBias:$,passPastInKv:w,qkvFormat:g}},xc=e=>_t({...e}),Zi=_t({perm:[0,2,1,3]}),T1=(e,t,r,a,n,i,s)=>{let o=[a,n,i],l=pe.size(o),c=[{type:12,data:l},{type:12,data:s},{type:12,data:i}],f=p=>{let _=He("qkv_with_bias",t.dataType,o),S=be("qkv",t.dataType,o),y=be("bias",r.dataType,o),I=[{name:"output_size",type:"u32"},{name:"bias_offset",type:"u32"},{name:"hidden_size",type:"u32"}];return`
  ${p.registerUniforms(I).declareVariables(S,y,_)}
  ${p.mainStart()}
    ${p.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let bias_offset_idx = (global_idx % uniforms.hidden_size) + uniforms.bias_offset;

    qkv_with_bias[global_idx] = qkv[global_idx] + bias[bias_offset_idx];
  }`};return e.compute({name:"MultiHeadAttentionAddBias",shaderCache:{inputDependencies:["type","type"]},getRunData:()=>({outputs:[{dims:o,dataType:t.dataType,gpuDataType:0}],dispatchGroup:{x:Math.ceil(l/64)},programUniforms:c}),getShaderSource:f},{inputs:[t,r],outputs:[-1]})[0]},Ja=(e,t,r,a,n,i,s,o)=>{let l=i;if(s&&pe.size(s.dims)>0){if(a===1)throw new Error("AddBiasReshape is not implemented. Please export your model with packed QKV or KV");return l=T1(e,i,s,t,a,r*n,o),l=l.reshape([t,a,r,n]),r===1||a===1?l:e.compute(rr(l,Zi.perm),{inputs:[l],outputs:[-1]})[0]}else return i.dims.length===3&&(l=i.reshape([t,a,r,n])),r===1||a===1?l:e.compute(rr(l,Zi.perm),{inputs:[l],outputs:[-1]})[0]},Sc=(e,t)=>{let r=k1(e.inputs,t),a=e.inputs[0],n=Yt(e.inputs,1),i=Yt(e.inputs,2),s=Yt(e.inputs,3),o=Yt(e.inputs,4),l=Yt(e.inputs,5),c=Yt(e.inputs,6),f=Yt(e.inputs,7);if(a.dims.length===5)throw new Error("Packed QKV is not implemented");if(n?.dims.length===5)throw new Error("Packed KV is not implemented");let p=n&&i&&n.dims.length===4&&i.dims.length===4,_=Ja(e,r.batchSize,r.numHeads,r.sequenceLength,r.headSize,a,s,0);if(p)return rn(e,_,n,i,o,void 0,c,f,l,r);if(!n||!i)throw new Error("key and value must be provided");let S=Ja(e,r.batchSize,r.numHeads,r.kvSequenceLength,r.headSize,n,s,r.hiddenSize),y=Ja(e,r.batchSize,r.numHeads,r.kvSequenceLength,r.vHeadSize,i,s,2*r.hiddenSize);rn(e,_,S,y,o,void 0,c,f,l,r)}}),E1,I1,A1,B1,Rs,Tc,Ec,Ic=Se(()=>{"use strict";Qe(),tt(),At(),rt(),E1=e=>{if(!e||e.length<1)throw new Error("too few inputs")},I1=(e,t)=>{let r=[],a=t.numOutputs;return e[1].dims[0]>0&&(e[1].getBigInt64Array().forEach(n=>r.push(Number(n))),a=r.length),_t({numOutputs:a,axis:t.axis,splitSizes:r})},A1=e=>`
fn calculateOutputIndex(index: u32) -> u32 {
    for (var i: u32 = 0u; i < ${e}u; i += 1u ) {
    if (index < ${Ue("uniforms.size_in_split_axis","i",e)}) {
        return i;
    }
    }
    return ${e}u;
}`,B1=e=>{let t=e.length,r=[];for(let a=0;a<t;++a){let n=e[a].setByIndices("indices","input[global_idx]");t===1?r.push(n):a===0?r.push(`if (output_number == ${a}u) { ${n} }`):a===t-1?r.push(`else { ${n} }`):r.push(`else if (output_number == ${a}) { ${n} }`)}return`
      fn writeBufferData(output_number: u32, indices: ${e[0].type.indices}, global_idx: u32) {
        ${r.join(`
`)}
      }`},Rs=(e,t)=>{let r=e[0].dims,a=pe.size(r),n=e[0].dataType,i=pe.normalizeAxis(t.axis,r.length),s=new Array(t.numOutputs),o=be("input",n,r.length),l=new Array(t.numOutputs),c=[],f=[],p=0,_=[{type:12,data:a}];for(let y=0;y<t.numOutputs;y++){p+=t.splitSizes[y],l[y]=p;let I=r.slice();I[i]=t.splitSizes[y],f.push(I),s[y]=He(`output${y}`,n,I.length),c.push({dims:f[y],dataType:e[0].dataType})}_.push({type:12,data:l},...Fe(r,...f));let S=y=>`
  ${y.registerUniform("input_size","u32").registerUniform("size_in_split_axis","u32",l.length).declareVariables(o,...s)}
  ${A1(l.length)}
  ${B1(s)}

  ${y.mainStart()}
    ${y.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.input_size")}

    var indices = ${o.offsetToIndices("global_idx")};
    var index = ${o.indicesGet("indices",i)};
    let output_number = calculateOutputIndex(index);
    if (output_number != 0) {
      index -= ${Ue("uniforms.size_in_split_axis","output_number - 1u",l.length)};
      ${o.indicesSet("indices",i,"index")};
    }
    writeBufferData(output_number, indices, global_idx);
  }`;return{name:"Split",shaderCache:{hint:t.cacheKey,inputDependencies:["rank"]},getShaderSource:S,getRunData:()=>({outputs:c,dispatchGroup:{x:Math.ceil(a/64)},programUniforms:_})}},Tc=(e,t)=>{E1(e.inputs);let r=e.inputs.length===1?t:I1(e.inputs,t);e.compute(Rs(e.inputs,r),{inputs:[0]})},Ec=e=>{let t=e.axis,r=e.splitSizes,a=e.numOutputs<0?r.length:e.numOutputs;if(a!==r.length)throw new Error("numOutputs and splitSizes lengh must be equal");return _t({axis:t,numOutputs:a,splitSizes:r})}}),R1,Wn,Ac,Bc=Se(()=>{"use strict";Qe(),tt(),At(),rt(),R1=(e,t)=>{let[r,a,n,i]=e,{numHeads:s,rotaryEmbeddingDim:o}=t;if(r.dims.length!==3&&r.dims.length!==4)throw new Error(`Input 'x' is expected to have 3 or 4 dimensions, got ${r.dims.length}`);if(!pe.areEqual(a.dims,[])&&!pe.areEqual(a.dims,[1])&&a.dims.length!==2)throw new Error(`Input 'position_ids' is expected to have 0, 1, or 2 dimensions, got ${a.dims.length}`);if(n.dims.length!==2)throw new Error(`Input 'cos_cache' is expected to have 2 dimensions, got ${n.dims.length}`);if(i.dims.length!==2)throw new Error(`Input 'sin_cache' is expected to have 2 dimensions, got ${i.dims.length}`);if(!pe.areEqual(n.dims,i.dims))throw new Error("Inputs 'cos_cache' and 'sin_cache' are expected to have the same shape");if(o>0&&s===0)throw new Error("num_heads must be provided if rotary_embedding_dim is specified");let l=r.dims[0],c=r.dims[r.dims.length-2],f=n.dims[0],p=pe.sizeFromDimension(r.dims,1)/c,_=o===0?n.dims[1]*2:p/s;if(o>_)throw new Error("rotary_embedding_dim must be less than or equal to head_size");if(a.dims.length===2){if(l!==a.dims[0])throw new Error(`Input 'position_ids' dimension 0 should be of size batch_size, got ${a.dims[0]}`);if(c!==a.dims[1])throw new Error(`Input 'position_ids' dimension 1 should be of size sequence_length, got ${a.dims[1]}`)}if(_/2!==n.dims[1]&&o/2!==n.dims[1])throw new Error(`Input 'cos_cache' dimension 1 should be same as head_size / 2 or rotary_embedding_dim / 2, got ${n.dims[1]}`);if(c>f)throw new Error("Updating cos_cache and sin_cache in RotaryEmbedding is not currently supported")},Wn=(e,t)=>{let{interleaved:r,numHeads:a,rotaryEmbeddingDim:n,scale:i}=t,s=e[0].dims[0],o=pe.sizeFromDimension(e[0].dims,1),l=e[0].dims[e[0].dims.length-2],c=o/l,f=e[2].dims[1],p=n===0?f*2:c/a,_=new Array(s,l,c/p,p-f),S=pe.computeStrides(_),y=[{type:1,data:i},{type:12,data:_},{type:12,data:S},...e[0].dims.length===3?new Array({type:12,data:[o,c,p,1]}):[],...e[0].dims.length===4?new Array({type:12,data:[o,p,l*p,1]}):[],...Fe(e[0].dims,e[1].dims,e[2].dims,e[3].dims,e[0].dims)],I=M=>{let g=be("input",e[0].dataType,e[0].dims.length),h=be("position_ids",e[1].dataType,e[1].dims.length),b=be("cos_cache",e[2].dataType,e[2].dims.length),w=be("sin_cache",e[3].dataType,e[3].dims.length),d=He("output",e[0].dataType,e[0].dims.length);return M.registerUniforms([{name:"scale",type:"f32"},{name:"global_shape",type:"u32",length:_.length},{name:"global_strides",type:"u32",length:S.length},{name:"input_output_strides",type:"u32",length:S.length}]),`
        ${M.declareVariables(g,h,b,w,d)}

        ${M.mainStart(xa)}
          let half_rotary_emb_dim = uniforms.${b.name}_shape[1];
          let bsnh = global_idx / uniforms.global_strides % uniforms.global_shape;
          let size = uniforms.global_shape[0] * uniforms.global_strides[0];
          ${M.guardAgainstOutOfBoundsWorkgroupSizes("size")}

          if (bsnh[3] < half_rotary_emb_dim) {
            let position_ids_idx =
                ${h.broadcastedIndicesToOffset("bsnh.xy",He("",h.type.tensor,2))};
            let position_id =
                u32(${h.getByOffset("position_ids_idx")}) + select(0, bsnh[1], position_ids_idx == 0);
            let i = dot(bsnh, uniforms.input_output_strides) + select(0, bsnh[3], ${r});
            let j = i + select(half_rotary_emb_dim, 1, ${r});
            let re = ${g.getByOffset("i")} * ${b.get("position_id","bsnh[3]")} -
                ${g.getByOffset("j")} * ${w.get("position_id","bsnh[3]")};
            ${d.setByOffset("i","re")}
            let im = ${g.getByOffset("i")} * ${w.get("position_id","bsnh[3]")} +
                ${g.getByOffset("j")} * ${b.get("position_id","bsnh[3]")};
            ${d.setByOffset("j","im")}
          } else {
            let k = dot(bsnh, uniforms.input_output_strides) + half_rotary_emb_dim;
            ${d.setByOffset("k",g.getByOffset("k"))}
          }
        }`};return{name:"RotaryEmbedding",shaderCache:{hint:_t({interleaved:r}).cacheKey,inputDependencies:["rank","rank","rank","rank"]},getShaderSource:I,getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(pe.size(_)/xa)},programUniforms:y})}},Ac=(e,t)=>{R1(e.inputs,t),e.compute(Wn(e.inputs,t))}}),M1,C1,Qi,z1,Rc,w_=Se(()=>{"use strict";At(),Qe(),Xs(),kc(),Ic(),qr(),Bc(),rt(),M1=(e,t)=>{if(t.doRotary&&e.length<=7)throw new Error("cos_cache and sin_cache inputs are required if do_rotary is specified");let r=e[0],a=e[1],n=e[2],i=e[3],s=e[4];if(t.doRotary!==0&&e.length<=7)throw new Error("cos_cast and sin_cache are expected if do_rotary attribute is non-zero");if(t.localWindowSize!==-1)throw new Error("Local attention is not supported");if(t.softcap!==0)throw new Error("Softcap is not supported");if(t.rotaryInterleaved!==0)throw new Error("Rotary interleaved is not supported");if(t.smoothSoftmax)throw new Error("Smooth softmax is not supported");if(r.dims.length!==3&&r.dims.length!==5)throw new Error("Input query is expected to have 3 or 5 dimensions");let o=!1,l=r.dims[0],c=r.dims[1],f=r.dims.length===3?o?r.dims[2]/3:r.dims[2]:t.numHeads*r.dims[4],p=c,_=0,S=!a||a.dims.length===0,y=Math.floor(S?f/(t.numHeads+2*t.kvNumHeads):f/t.numHeads);S&&(f=y*t.numHeads);let I=i&&i.dims.length!==0,M=s&&s.dims.length!==0;if(I&&i.dims.length===4&&i.dims[0]===l&&i.dims[1]!==t.kvNumHeads&&i.dims[2]===t.kvNumHeads&&i.dims[3]===y)throw new Error("BSNH pastKey/pastValue is not supported");if(I&&M){if(i.dims.length!==4)throw new Error('Input "past_key" is expected to have 4 dimensions');if(s.dims.length!==4)throw new Error('Input "past_value" is expected to have 4 dimensions');_=i.dims[2]}else if(I||M)throw new Error('Input "past_key" and "past_value" shall be both present or both absent');let g=1;if(a&&a.dims.length>0){if(r.dims.length!==3)throw new Error('Input "query" is expected to have 3 dimensions when key is given');if(a.dims.length<3||a.dims.length>5)throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(r.dims[0]!==a.dims[0])throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');if(a.dims.length===3){if(r.dims[2]%a.dims[2]!==0)throw new Error('Dimension 2 of "query" should be a multiple of "key"');p=a.dims[1]}else if(a.dims.length===5){if(a.dims[2]!==t.numHeads||a.dims[3]!==2||a.dims[4]!==y)throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(n)throw new Error('Expect "value" be none when "key" has packed kv format.');p=a.dims[1]}else{if(a.dims[1]!==t.numHeads||a.dims[3]!==y)throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');p=a.dims[2]}}else{if(r.dims.length!==3&&r.dims.length!==5)throw new Error('Input "query" is expected to have 3 or 5 dimensions when key is empty');if(r.dims.length===5&&(r.dims[2]!==t.numHeads||r.dims[3]!==3))throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');g=3}let h=0,b=!1,w=t.kvNumHeads?y*t.kvNumHeads:f;if(n&&n.dims.length>0){if(n.dims.length!==3&&n.dims.length!==4)throw new Error('Input "value" is expected to have 3 or 4 dimensions');if(r.dims[0]!==n.dims[0])throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(n.dims.length===3){if(p!==n.dims[1])throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');w=n.dims[2]}else{if(p!==n.dims[2])throw new Error('Input "past_key" and "past_value" shall have the same dim 2 (kv_sequence_length)');w=n.dims[1]*n.dims[3],b=!0}}let d=e.length>4?e[5]:void 0;if(d&&d.dims.length!==1&&d.dims[0]!==l)throw new Error('Input "seqlens" is expected to have 1 dimension and the same dim 0 as batch_size');return{batchSize:l,sequenceLength:c,pastSequenceLength:_,kvSequenceLength:p,totalSequenceLength:-1,maxSequenceLength:-1,inputHiddenSize:0,hiddenSize:f,vHiddenSize:w,headSize:y,vHeadSize:Math.floor(w/t.kvNumHeads),numHeads:t.numHeads,kvNumHeads:t.kvNumHeads,nReps:t.numHeads/t.kvNumHeads,pastPresentShareBuffer:!1,maskType:h,scale:t.scale,broadcastResPosBias:!1,passPastInKv:b,qkvFormat:g}},C1=_t({perm:[0,2,1,3]}),Qi=(e,t,r)=>{let a=t,n=r.kvNumHeads;return t.dims.length===3&&r.kvSequenceLength!==0&&(a=t.reshape([r.batchSize,r.kvSequenceLength,n,r.headSize]),a=e.compute(rr(a,C1.perm),{inputs:[a],outputs:[-1]})[0]),a},z1=(e,t,r,a)=>{let n=7,i=["type","type"],s=[e*t],o=e*t,l=[{type:12,data:o},{type:12,data:t},{type:12,data:e}],c=f=>{let p=be("seq_lens",r.dataType,r.dims),_=be("total_seq_lens",a.dataType,a.dims),S=He("pos_ids",n,s),y=[{name:"output_size",type:"u32"},{name:"sequence_length",type:"u32"},{name:"batch_size",type:"u32"}];return`
  ${f.registerUniforms(y).declareVariables(p,_,S)}
  ${f.mainStart()}
    ${f.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let total_sequence_length = u32(${_.getByOffset("0")});
    let is_subsequent_prompt = uniforms.sequence_length > 1 && uniforms.sequence_length != total_sequence_length;
    let is_first_prompt = !is_subsequent_prompt && uniforms.sequence_length == total_sequence_length;
    let batch_idx = global_idx / uniforms.sequence_length;
    let sequence_idx = i32(global_idx % uniforms.sequence_length);
    var pos_id: i32 = 0;
    let seqlen = ${p.getByOffset("batch_idx")};
    let total_seqlen = seqlen + 1;
    if (is_first_prompt) {
      if (sequence_idx < total_seqlen) {
        pos_id = sequence_idx;
      } else {
        pos_id = 1;
      }
      ${S.setByOffset("global_idx","pos_id")}
    } else if (is_subsequent_prompt) {
      let past_seqlen = total_seqlen - i32(uniforms.sequence_length);
      if (past_seqlen + sequence_idx < total_seqlen) {
        pos_id = past_seqlen + sequence_idx;
      } else {
        pos_id = 1;
      }
      ${S.setByOffset("global_idx","pos_id")}
    } else if (global_idx < uniforms.batch_size) {
      ${S.setByOffset("global_idx","seqlen")}
    };
  }
  `};return{name:"GeneratePositionIds",shaderCache:{hint:`${e};${t}`,inputDependencies:i},getRunData:()=>({outputs:[{dims:s,dataType:n}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:l}),getShaderSource:c}},Rc=(e,t)=>{let r=M1(e.inputs,t);if(e.inputs[0].dims.length===5)throw new Error("Packed QKV is not implemented");if(e.inputs[1]?.dims.length===5)throw new Error("Packed KV is not implemented");let a=e.inputs[0],n=e.inputs[1]&&e.inputs[1].dims.length>0?e.inputs[1]:void 0,i=e.inputs[2]&&e.inputs[2].dims.length>0?e.inputs[2]:void 0,s=e.inputs[3]&&e.inputs[3].dims.length!==0?e.inputs[3]:void 0,o=e.inputs[4]&&e.inputs[4].dims.length!==0?e.inputs[4]:void 0,l=e.inputs.length>4?e.inputs[5]:void 0,c=e.inputs.length>5?e.inputs[6]:void 0,f=r.kvNumHeads?r.kvNumHeads:r.numHeads,p=_t({axis:2,numOutputs:3,splitSizes:[r.numHeads*r.headSize,f*r.headSize,f*r.headSize]}),[_,S,y]=!n&&!i?e.compute(Rs([a],p),{inputs:[a],outputs:[-1,-1,-1]}):[a,n,i],I,M;if(t.doRotary){let w=e.compute(z1(r.batchSize,r.sequenceLength,l,c),{inputs:[l,c],outputs:[-1]})[0],d=e.inputs[7],$=e.inputs[8],R=_t({interleaved:t.rotaryInterleaved!==0,numHeads:r.numHeads,rotaryEmbeddingDim:0,scale:t.scale}),N=[_,w,d,$],U=[-1];I=e.compute(Wn(N,R),{inputs:N,outputs:U})[0],N.splice(0,1,S);let q=_t({interleaved:t.rotaryInterleaved!==0,numHeads:r.kvNumHeads,rotaryEmbeddingDim:0,scale:t.scale});M=e.compute(Wn(N,q),{inputs:N,outputs:U})[0]}let g=Ja(e,r.batchSize,r.numHeads,r.sequenceLength,r.headSize,t.doRotary?I:_,void 0,0),h=Qi(e,t.doRotary?M:S,r),b=Qi(e,y,r);rn(e,g,h,b,void 0,void 0,s,o,void 0,r,l,c)}}),Ji,O1,N1,Mc,v_=Se(()=>{"use strict";Qe(),tt(),qr(),rt(),Ji=(e,t,r,a,n,i,s,o)=>{let l=Tt(i),c=l===1?"f32":`vec${l}f`,f=l===1?"vec2f":`mat2x${l}f`,p=n*s,_=64;p===1&&(_=256);let S=[n,s,i/l],y=[n,s,2],I=["rank","type","type"],M=[];M.push(...Fe(S,y));let g=h=>{let b=be("x",t.dataType,3,l),w=be("scale",r.dataType,r.dims),d=be("bias",a.dataType,a.dims),$=He("output",1,3,2),R=[b,w,d,$];return`
  var<workgroup> workgroup_shared : array<${f}, ${_}>;
  const workgroup_size = ${_}u;
  ${h.declareVariables(...R)}
  ${h.mainStart(_)}
    let batch = workgroup_index / uniforms.x_shape[1];
    let channel = workgroup_index % uniforms.x_shape[1];
    let hight = uniforms.x_shape[2];
    // initialize workgroup memory
    var sum = ${c}(0);
    var squared_sum = ${c}(0);
    for (var h = local_idx; h < hight; h += workgroup_size) {
      let value = ${c}(${b.get("batch","channel","h")});
      sum += value;
      squared_sum += value * value;
    }
    workgroup_shared[local_idx] = ${f}(sum, squared_sum);
    workgroupBarrier();

    for (var currSize = workgroup_size >> 1;  currSize > 0; currSize = currSize >> 1) {
      if (local_idx < currSize) {
        workgroup_shared[local_idx] = workgroup_shared[local_idx] + workgroup_shared[local_idx + currSize];
      }
      workgroupBarrier();
    }
    if (local_idx == 0) {
      let sum_final = ${Lr("workgroup_shared[0][0]",l)} / f32(hight * ${l});
      let squared_sum_final = ${Lr("workgroup_shared[0][1]",l)} / f32(hight * ${l});

      let inv_std_dev = inverseSqrt(squared_sum_final - sum_final * sum_final + f32(${o}));
      let channel_scale = inv_std_dev * f32(scale[channel]);
      let channel_shift = f32(bias[channel]) - sum_final * channel_scale;
      output[workgroup_index] = vec2f(channel_scale, channel_shift);
    }
  }`};return e.compute({name:"InstanceNormComputeChannelScaleShift",shaderCache:{hint:`${l};${o};${_}`,inputDependencies:I},getRunData:()=>({outputs:[{dims:y,dataType:1}],dispatchGroup:{x:p},programUniforms:M}),getShaderSource:g},{inputs:[t,r,a],outputs:[-1]})[0]},O1=(e,t,r)=>{let a=t[0].dims,n=a,i=2,s=a[0],o=a[1],l=pe.sizeFromDimension(a,i),c=Tt(l),f=pe.size(n)/c,p=Ji(e,t[0],t[1],t[2],s,l,o,r.epsilon),_=[s,o,l/c],S=[s,o],y=["type","none"],I=M=>{let g=be("x",t[0].dataType,_.length,c),h=be("scale_shift",1,S.length,2),b=He("output",t[0].dataType,_.length,c),w=[g,h,b];return`
  ${M.registerUniform("output_size","u32").declareVariables(...w)}
  ${M.mainStart()}
  ${M.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let outputIndices = ${b.offsetToIndices("global_idx")};
      let batch = outputIndices[0];
      let channel = outputIndices[1];
      let scale_shift = ${h.getByIndices("vec2<u32>(batch, channel)")};
      let value = ${g.getByOffset("global_idx")} * ${b.type.value}(scale_shift.x) + ${b.type.value}(scale_shift.y);
      ${b.setByOffset("global_idx","value")};
  }`};e.compute({name:"InstanceNormalization",shaderCache:{hint:`${c}`,inputDependencies:y},getRunData:()=>({outputs:[{dims:n,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(f/64)},programUniforms:[{type:12,data:f},...Fe(_,S,_)]}),getShaderSource:I},{inputs:[t[0],p]})},N1=(e,t,r)=>{let a=t[0].dims,n=a,i=a[0],s=a[a.length-1],o=pe.sizeFromDimension(a,1)/s,l=Tt(s),c=pe.size(n)/l,f=[{type:12,data:o},{type:12,data:Math.floor(s/l)}],p=["type","type"],_=!1,S=[0,a.length-1];for(let g=0;g<a.length-2;g++)_=_||a[g+1]!==1,S.push(g+1);_=_&&a[a.length-1]!==1;let y=_?e.compute(rr(e.inputs[0],S),{inputs:[e.inputs[0]],outputs:[-1]})[0]:e.inputs[0].reshape(Array.from({length:a.length},(g,h)=>a[S[h]])),I=Ji(e,y,t[1],t[2],i,o,s,r.epsilon),M=g=>{let h=Nt(t[0].dataType),b=l===1?"vec2f":`mat${l}x2f`,w=R=>{let N=R===0?"x":"y",U=l===1?"f32":`vec${l}f`;switch(l){case 1:return`${h}(${U}(scale.${N}))`;case 2:return`vec2<${h}>(${U}(scale[0].${N}, scale[1].${N}))`;case 4:return`vec4<${h}>(${U}(scale[0].${N}, scale[1].${N}, scale[2].${N}, scale[3].${N}))`;default:throw new Error(`Not supported compoents ${l}`)}},d=be("input",t[0].dataType,t[0].dims,l),$=He("output",t[0].dataType,n,l);return`
  @group(0) @binding(0) var<storage, read> input : array<${d.type.storage}>;
  @group(0) @binding(1) var<storage, read> scale_input : array<${b}>;
  @group(0) @binding(2) var<storage, read_write> output : array<${$.type.storage}>;
  struct Uniforms {H: u32, C : u32};
  @group(0) @binding(3) var<uniform> uniforms: Uniforms;

  ${g.mainStart()}
    let current_image_number = global_idx / (uniforms.C * uniforms.H);
    let current_channel_number = global_idx % uniforms.C;

    let scale_offset = current_image_number * uniforms.C + current_channel_number;
    let scale = scale_input[scale_offset];
    output[global_idx] = fma(input[global_idx], ${w(0)}, ${w(1)});
  }`};e.compute({name:"InstanceNormalizationNHWC",shaderCache:{hint:`${l}`,inputDependencies:p},getRunData:()=>({outputs:[{dims:n,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(c/64)},programUniforms:f}),getShaderSource:M},{inputs:[t[0],I]})},Mc=(e,t)=>{t.format==="NHWC"?N1(e,e.inputs,t):O1(e,e.inputs,t)}}),D1,P1,Cc,$_=Se(()=>{"use strict";Qe(),tt(),rt(),D1=e=>{if(!e||e.length<2)throw new Error("layerNorm requires at least 2 inputs.")},P1=(e,t,r)=>{let a=t.simplified,n=e[0].dims,i=e[1],s=!a&&e[2],o=n,l=pe.normalizeAxis(t.axis,n.length),c=pe.sizeToDimension(n,l),f=pe.sizeFromDimension(n,l),p=pe.size(i.dims),_=s?pe.size(s.dims):0;if(p!==f||s&&_!==f)throw new Error(`Size of X.shape()[axis:] == ${f}.
       Size of scale and bias (if provided) must match this.
       Got scale size of ${p} and bias size of ${_}`);let S=[];for(let d=0;d<n.length;++d)d<l?S.push(n[d]):S.push(1);let y=Tt(f),I=["type","type"],M=[{type:12,data:c},{type:1,data:f},{type:12,data:Math.floor(f/y)},{type:1,data:t.epsilon}];s&&I.push("type");let g=r>1,h=r>2,b=d=>{let $=Nt(e[0].dataType),R=[be("x",e[0].dataType,e[0].dims,y),be("scale",i.dataType,i.dims,y)];s&&R.push(be("bias",s.dataType,s.dims,y)),R.push(He("output",e[0].dataType,o,y)),g&&R.push(He("mean_data_output",1,S)),h&&R.push(He("inv_std_output",1,S));let N=[{name:"norm_count",type:"u32"},{name:"norm_size",type:"f32"},{name:"norm_size_vectorized",type:"u32"},{name:"epsilon",type:"f32"}];return`
  ${d.registerUniforms(N).declareVariables(...R)}
  ${d.mainStart()}
    ${d.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.norm_count")}
    let offset = global_idx * uniforms.norm_size_vectorized;
    var mean_vector = ${$s("f32",y)};
    var mean_square_vector = ${$s("f32",y)};

    for (var h: u32 = 0u; h < uniforms.norm_size_vectorized; h++) {
      let value = ${va($,y,"x[h + offset]")};
      mean_vector += value;
      mean_square_vector += value * value;
    }
    let mean = ${Lr("mean_vector",y)} / uniforms.norm_size;
    let inv_std_dev = inverseSqrt(${Lr("mean_square_vector",y)} / uniforms.norm_size ${a?"":"- mean * mean"} + uniforms.epsilon);

    for (var j: u32 = 0; j < uniforms.norm_size_vectorized; j++) {
      let f32input = ${va($,y,"x[j + offset]")};
      let f32scale = ${va($,y,"scale[j]")};
      output[j + offset] = ${R[0].type.value}((f32input ${a?"":"- mean"}) * inv_std_dev * f32scale
        ${s?`+ ${va($,y,"bias[j]")}`:""}
      );
    }

    ${g?"mean_data_output[global_idx] = mean":""};
    ${h?"inv_std_output[global_idx] = inv_std_dev":""};
  }`},w=[{dims:o,dataType:e[0].dataType}];return g&&w.push({dims:S,dataType:1}),h&&w.push({dims:S,dataType:1}),{name:"LayerNormalization",shaderCache:{hint:`${y};${r};${a}`,inputDependencies:I},getRunData:()=>({outputs:w,dispatchGroup:{x:Math.ceil(c/64)},programUniforms:M}),getShaderSource:b}},Cc=(e,t)=>{D1(e.inputs),e.compute(P1(e.inputs,t,e.outputCount))}}),V1,zc,x_=Se(()=>{"use strict";tt(),Js(),eo(),V1=e=>{if(!e||e.length!==2)throw new Error("MatMul requires 2 inputs.");if(e[0].dims[e[0].dims.length-1]!==e[1].dims[e[1].dims.length-2])throw new Error("shared dimension does not match.")},zc=e=>{V1(e.inputs);let t=$a.calcShape(e.inputs[0].dims,e.inputs[1].dims,!0);if(!t)throw new Error("Can't use matmul on the given tensors");let r=t[t.length-1],a=e.inputs[0].dims[e.inputs[0].dims.length-1];if(r<8&&a<8)e.compute(Qs(e.inputs,{activation:""},t));else{let n=t[t.length-2],i=pe.size(e.inputs[0].dims.slice(0,-2)),s=pe.size(e.inputs[1].dims.slice(0,-2));if(i!==1&&n===1&&s===1){let o=e.inputs[0].reshape([1,i,a]),l=e.inputs[1].reshape([1,a,r]),c=[1,i,r],f=[o,l];e.compute(Un(f,{activation:""},t,c),{inputs:f})}else e.compute(Un(e.inputs,{activation:""},t))}}}),L1,q1,H1,Oc,Nc,S_=Se(()=>{"use strict";Qe(),tt(),At(),rt(),L1=(e,t)=>{if(e.length<3||e.length>4)throw new Error("MatMulNBits requires 3 or 4 inputs");let r=e[0],a=r.dims.length;if(r.dims[a-1]!==t.k)throw new Error("The last dim of input shape does not match the k value");let n=Math.floor((t.k+t.blockSize-1)/t.blockSize),i=t.blockSize/8*t.bits,s=e[1];if(!pe.areEqual(s.dims,[t.n,n,i]))throw new Error("The second inputs must be 3D tensor with shape N X nBlocksPerCol X blobSize");let o=e[2].dims;if(pe.size(o)!==t.n*n)throw new Error("scales input size error.");if(e.length===4){let l=e[3].dims,c=t.bits>4?t.n*n:t.n*Math.floor((n+1)/2);if(pe.size(l)!==c)throw new Error("zeroPoints input size error.")}},q1=(e,t)=>{let r=e[0].dims,a=r.length,n=r[a-2],i=t.k,s=t.n,o=r.slice(0,a-2),l=pe.size(o),c=e[1].dims[2]/4,f=e[0].dataType,p=Tt(t.k),_=Tt(c),S=Tt(s),y=o.concat([n,s]),I=n>1&&s/S%2===0?2:1,M=pe.size(y)/S/I,g=64,h=[],b=[l,n,i/p],w=pe.convertShape(e[1].dims).slice();w.splice(-1,1,c/_),h.push(...Fe(b)),h.push(...Fe(w)),h.push(...Fe(e[2].dims)),e.length===4&&h.push(...Fe(pe.convertShape(e[3].dims)));let d=[l,n,s/S];h.push(...Fe(d));let $=R=>{let N=b.length,U=be("a",e[0].dataType,N,p),q=be("b",12,w.length,_),W=be("scales",e[2].dataType,e[2].dims.length),se=[U,q,W],V=e.length===4?be("zero_points",12,e[3].dims.length):void 0;V&&se.push(V);let v=d.length,L=He("output",e[0].dataType,v,S),G=Nt(e[0].dataType),X=(()=>{switch(p){case 1:return`array<${G}, 8>`;case 2:return`mat4x2<${G}>`;case 4:return`mat2x4<${G}>`;default:throw new Error(`${p}-component is not supported.`)}})(),K=()=>{let E=`
          // reuse a data
            var input_offset = ${U.indicesToOffset(`${U.type.indices}(batch, row, word_offset)`)};
            var a_data: ${X};
            for (var j: u32 = 0; j < ${8/p}; j++) {
              a_data[j] = ${U.getByOffset("input_offset")};
              input_offset++;
            }
          `;for(let x=0;x<S*I;x++)E+=`
            b_value = ${_===1?`b${x}_data`:`b${x}_data[i]`};
            b_value_lower = unpack4xU8(b_value & b_mask);
            b_value_upper = unpack4xU8((b_value >> 4) & b_mask);
            b_quantized_values = ${X}(${Array.from({length:4},(T,k)=>`${G}(b_value_lower[${k}]), ${G}(b_value_upper[${k}])`).join(", ")});
            b_dequantized_values = ${p===1?`${X}(${Array.from({length:8},(T,k)=>`(b_quantized_values[${k}] - ${V?`zero_point${x}`:"zero_point"}) * scale${x}`).join(", ")});`:`(b_quantized_values - ${X}(${Array(8).fill(`${V?`zero_point${x}`:"zero_point"}`).join(",")})) * scale${x};`};
            workgroup_shared[local_id.x * ${I} + ${Math.floor(x/S)}]${S>1?`[${x%S}]`:""} += ${Array.from({length:8/p},(T,k)=>`${p===1?`a_data[${k}] * b_dequantized_values[${k}]`:`dot(a_data[${k}], b_dequantized_values[${k}])`}`).join(" + ")};
          `;return E},J=()=>{let E=`
            var col_index = col * ${S};
            ${V?`
            let zero_point_bytes_per_col = (nBlocksPerCol + 1) / 2;
            var zero_point_byte_count: u32;
            var zero_point_word_index: u32;
            var zero_point_byte_offset: u32;
            let zero_point_nibble_offset: u32 = block & 0x1u;
            var zero_point_bits_offset: u32;
            var zero_point_word: u32;`:`
            // The default zero point is 8 for unsigned 4-bit quantization.
            let zero_point = ${G}(8);`}
            `;for(let x=0;x<S*I;x++)E+=`
            let scale${x} = ${W.getByOffset("col_index * nBlocksPerCol + block")};
            ${V?`
            zero_point_byte_count = col_index * zero_point_bytes_per_col + (block >> 0x1u);
            zero_point_word_index = zero_point_byte_count >> 0x2u;
            zero_point_byte_offset = zero_point_byte_count & 0x3u;
            zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_nibble_offset << 2);
            zero_point_word = ${V.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
            let zero_point${x} = ${G}((zero_point_word) & 0xFu);`:""}
            col_index += 1;`;return E},F=()=>{let E=`col_index = col * ${S};`;for(let x=0;x<S*I;x++)E+=`
            let b${x}_data = ${q.getByIndices(`${q.type.indices}(col_index, block, word)`)};
            col_index += 1;`;return E+=`
            var b_value: u32;
            let b_mask: u32 = 0x0F0F0F0Fu;
            var b_value_lower: vec4<u32>;
            var b_value_upper: vec4<u32>;
            var b_quantized_values: ${X};
            var b_dequantized_values: ${X};`,E};return`
        var<workgroup> workgroup_shared: array<${L.type.value}, ${I*g}>;
        ${R.declareVariables(...se,L)}
        ${R.mainStart([g,1,1])}
          let output_indices = ${L.offsetToIndices(`(global_idx / ${g}) * ${I}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let nBlocksPerCol = uniforms.b_shape[1];

          for (var block = local_id.x; block < nBlocksPerCol; block += ${g}) {
            //process one block
            var word_offset: u32 = block * ${t.blockSize/p};
            ${J()}
            for (var word: u32 = 0; word < ${c}; word += ${_}) {
              ${F()}
              for (var i: u32 = 0; i < ${_}; i++) {
                ${K()}
                word_offset += ${8/p};
              }
            }
          }
          workgroupBarrier();

          if (local_id.x < ${I}) {
            var output_value: ${L.type.value} = ${L.type.value}(0);
            var workgroup_shared_offset: u32 = local_id.x;
            for (var b: u32 = 0u; b < ${g}u; b++) {
              output_value += workgroup_shared[workgroup_shared_offset];
              workgroup_shared_offset += ${I};
            }
            ${L.setByIndices(`${L.type.indices}(batch, row, col + local_id.x)`,"output_value")};
          }
        }`};return{name:"MatMulNBits",shaderCache:{hint:`${t.blockSize};${t.bits};${p};${_};${S};${I};${g}`,inputDependencies:Array(e.length).fill("rank")},getRunData:()=>({outputs:[{dims:y,dataType:f}],dispatchGroup:{x:M},programUniforms:h}),getShaderSource:$}},H1=(e,t)=>{let r=e[0].dims,a=r.length,n=r[a-2],i=t.k,s=t.n,o=r.slice(0,a-2),l=pe.size(o),c=e[1].dims[2]/4,f=e[0].dataType,p=Tt(t.k),_=Tt(c),S=o.concat([n,s]),y=128,I=s%8===0?8:s%4===0?4:1,M=y/I,g=M*_*8,h=g/p,b=g/t.blockSize,w=pe.size(S)/I,d=[],$=[l,n,i/p],R=pe.convertShape(e[1].dims).slice();R.splice(-1,1,c/_),d.push(...Fe($)),d.push(...Fe(R)),d.push(...Fe(e[2].dims)),e.length===4&&d.push(...Fe(pe.convertShape(e[3].dims)));let N=[l,n,s];d.push(...Fe(N));let U=q=>{let W=$.length,se=be("a",e[0].dataType,W,p),V=be("b",12,R.length,_),v=be("scales",e[2].dataType,e[2].dims.length),L=[se,V,v],G=e.length===4?be("zero_points",12,e[3].dims.length):void 0;G&&L.push(G);let X=N.length,K=He("output",e[0].dataType,X),J=Nt(e[0].dataType),F=()=>{switch(p){case 1:return`
          let a_data0 = vec4<${J}>(sub_a[word_offset], sub_a[word_offset + 1], sub_a[word_offset + 2], sub_a[word_offset + 3]);
          let a_data1 = vec4<${J}>(sub_a[word_offset + 4], sub_a[word_offset + 5], sub_a[word_offset + 6], sub_a[word_offset + 7]);`;case 2:return`
          let a_data0 = vec4<${J}>(sub_a[word_offset], sub_a[word_offset + 1]);
          let a_data1 = vec4<${J}>(sub_a[word_offset + 2], sub_a[word_offset + 3]);`;case 4:return`
          let a_data0 = sub_a[word_offset];
          let a_data1 = sub_a[word_offset + 1];`;default:throw new Error(`${p}-component is not supported.`)}};return`
        var<workgroup> sub_a: array<${se.type.value}, ${h}>;
        var<workgroup> inter_results: array<array<${K.type.value}, ${M}>, ${I}>;
        ${q.declareVariables(...L,K)}
        ${q.mainStart([M,I,1])}
          let output_indices = ${K.offsetToIndices(`workgroup_index * ${I}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let n_blocks_per_col = uniforms.b_shape[1];
          let num_tiles =  (n_blocks_per_col - 1) / ${b} + 1;

          // Loop over shared dimension.
          for (var tile: u32 = 0; tile < num_tiles; tile += 1) {
            let a_col_start = tile * ${h};
            // load one tile A data into shared memory.
            for (var a_offset = local_idx; a_offset < ${h}; a_offset += ${y})
            {
              let a_col = a_col_start + a_offset;
              if (a_col < uniforms.a_shape[2])
              {
                sub_a[a_offset] = ${se.getByIndices(`${se.type.indices}(batch, row, a_col)`)};
              } else {
                sub_a[a_offset] = ${se.type.value}(0);
              }
            }
            workgroupBarrier();

            // each thread process one block
            let b_row = col + local_id.y;
            let block = tile * ${b} + local_id.x;
            ${G?`
            let zero_point_bytes_per_col = (n_blocks_per_col + 1) / 2;
            let zero_point_byte_count = b_row * zero_point_bytes_per_col + (block >> 0x1u);
            let zero_point_word_index = zero_point_byte_count >> 0x2u;
            let zero_point_byte_offset = zero_point_byte_count & 0x3u;
            let zero_point_nibble_offset: u32 = block & 0x1u;
            let zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_nibble_offset << 2);
            let zero_point_word = ${G.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
            let zero_point = ${J}((zero_point_word) & 0xFu);`:`
            // The default zero point is 8 for unsigned 4-bit quantization.
            let zero_point = ${J}(8);`}
            let scale = ${v.getByOffset("b_row * n_blocks_per_col + block")};
            let b_data = ${V.getByIndices(`${V.type.indices}(b_row, block, 0)`)};
            var word_offset = local_id.x * ${t.blockSize/p};
            for (var i: u32 = 0; i < ${_}; i++) {
              ${F()}
              let b_value = ${_===1?"b_data":"b_data[i]"};
              let b_value_lower = unpack4xU8(b_value & 0x0F0F0F0Fu);
              let b_value_upper = unpack4xU8((b_value >> 4) & 0x0F0F0F0Fu);
              let b_quantized_values = mat2x4<${J}>(${Array.from({length:4},(E,x)=>`${J}(b_value_lower[${x}]), ${J}(b_value_upper[${x}])`).join(", ")});
              let b_dequantized_values = (b_quantized_values - mat2x4<${J}>(${Array(8).fill("zero_point").join(",")})) * scale;
              inter_results[local_id.y][local_id.x] += ${Array.from({length:2},(E,x)=>`${`dot(a_data${x}, b_dequantized_values[${x}])`}`).join(" + ")};
              word_offset += ${8/p};
            }
            workgroupBarrier();
          }

          if (local_idx < ${I}) {
            var output_value: ${K.type.value} = ${K.type.value}(0);
            for (var b = 0u; b < ${M}; b++) {
              output_value += inter_results[local_idx][b];
            }
            if (col + local_idx < uniforms.output_shape[2])
            {
              ${K.setByIndices(`${K.type.indices}(batch, row, col + local_idx)`,"output_value")}
            }
          }
        }`};return{name:"BlockwiseMatMulNBits32",shaderCache:{hint:`${t.blockSize};${p};${_};${M};${I}`,inputDependencies:Array(e.length).fill("rank")},getRunData:()=>({outputs:[{dims:S,dataType:f}],dispatchGroup:{x:w},programUniforms:d}),getShaderSource:U}},Oc=(e,t)=>{L1(e.inputs,t),t.blockSize===32&&e.adapterInfo.isVendor("intel")&&e.adapterInfo.isArchitecture("gen-12lp")?e.compute(H1(e.inputs,t)):e.compute(q1(e.inputs,t))},Nc=e=>_t(e)}),U1,W1,G1,F1,j1,X1,K1,Y1,Dc,k_=Se(()=>{"use strict";Qe(),tt(),rt(),U1=e=>{if(!e||e.length<1)throw new Error("Too few inputs");if(e[0].dataType!==1&&e[0].dataType!==10)throw new Error("Input type must be float or float16.");if(e.length>=2){let t=e[0].dims.length*2===e[1].dims[0];if(e.length===4&&(t=e[3].dims[0]*2===e[1].dims[0]),!t)throw new Error("The pads should be a 1D tensor of shape [2 * input_rank] or [2 * num_axes].")}},W1=(e,t,r)=>{let a="";for(let n=t-1;n>=0;--n)a+=`
            k = i32(${e.indicesGet("indices",n)}) - ${Ue("uniforms.pads",n,r)};
            if (k < 0) {
              break;
            }
            if (k >= i32(${Ue("uniforms.x_shape",n,t)})) {
              break;
            }
            offset += k * i32(${Ue("uniforms.x_strides",n,t)});
        `;return`
          value = ${e.type.value}(uniforms.constant_value);
          for (var i = 0; i < 1; i++) {
            var offset = 0;
            var k = 0;
            ${a}
            value = x[offset];
          }
      `},G1=(e,t,r)=>{let a="";for(let n=t-1;n>=0;--n)a+=`
                k = i32(${e.indicesGet("indices",n)}) - ${Ue("uniforms.pads",n,r)};
                if (k < 0) {
                  k = -k;
                }
                {
                  let _2n_1 = 2 * (i32(${Ue("uniforms.x_shape",n,t)}) - 1);
                  k = k % _2n_1;
                  if(k >= i32(${Ue("uniforms.x_shape",n,t)})) {
                    k = _2n_1 - k;
                  }
                }
                offset += k * i32(${Ue("uniforms.x_strides",n,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${a}
              value = x[offset];
          `},F1=(e,t,r)=>{let a="";for(let n=t-1;n>=0;--n)a+=`
                k = i32(${e.indicesGet("indices",n)}) - ${Ue("uniforms.pads",n,r)};
                if (k < 0) {
                  k = 0;
                }
                if (k >= i32(${Ue("uniforms.x_shape",n,t)})) {
                  k = i32(${Ue("uniforms.x_shape",n,t)}) - 1;
                }
                offset += k * i32(${Ue("uniforms.x_strides",n,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${a}
              value = x[offset];
          `},j1=(e,t,r)=>{let a="";for(let n=t-1;n>=0;--n)a+=`
                k = i32(${e.indicesGet("indices",n)}) - ${Ue("uniforms.pads",n,r)};
                if (k < 0)  {
                  k += i32(${Ue("uniforms.x_shape",n,t)}]);
                }
                if (k >= i32(${Ue("uniforms.x_shape",n,t)})) {
                  k -= i32(${Ue("uniforms.x_shape",n,t)});
                }
                offset += k * i32(${Ue("uniforms.x_strides",n,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${a}
              value = x[offset];
          `},X1=(e,t,r)=>{switch(r.mode){case 0:return W1(e,t,r.pads.length);case 1:return G1(e,t,r.pads.length);case 2:return F1(e,t,r.pads.length);case 3:return j1(e,t,r.pads.length);default:throw new Error("Invalid mode")}},K1=(e,t)=>{let r=pe.padShape(e[0].dims.slice(),t.pads),a=e[0].dims,n=pe.size(r),i=[{type:12,data:n},{type:6,data:t.pads}],s=e.length>=3&&e[2].data;t.mode===0&&i.push({type:s?e[2].dataType:1,data:t.value}),i.push(...Fe(e[0].dims,r));let o=["rank"],l=c=>{let f=He("output",e[0].dataType,r.length),p=be("x",e[0].dataType,a.length),_=p.type.value,S=X1(f,a.length,t),y=[{name:"output_size",type:"u32"},{name:"pads",type:"i32",length:t.pads.length}];return t.mode===0&&y.push({name:"constant_value",type:s?_:"f32"}),`
            ${c.registerUniforms(y).declareVariables(p,f)}
            ${c.mainStart()}
            ${c.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

            let indices = ${f.offsetToIndices("global_idx")};

            var value = ${_}(0);
            ${S}
            output[global_idx] = value;
        }`};return{name:"Pad",shaderCache:{hint:`${t.mode}${s}`,inputDependencies:o},getRunData:()=>({outputs:[{dims:r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(pe.size(r)/64)},programUniforms:i}),getShaderSource:l}},Y1=(e,t)=>{if(e.length>1){let r=e[1].getBigInt64Array(),a=e.length>=3&&e[2].data?e[2].dataType===10?e[2].getUint16Array()[0]:e[2].getFloat32Array()[0]:0,n=e[0].dims.length,i=new Int32Array(2*n).fill(0);if(e.length>=4){let o=e[3].getBigInt64Array();for(let l=0;l<o.length;l++)i[Number(o[l])]=Number(r[l]),i[Number(o[l])+n]=Number(r[l+o.length])}else r.forEach((o,l)=>i[Number(l)]=Number(o));let s=[];return i.forEach(o=>s.push(o)),{mode:t.mode,value:a,pads:s}}else return t},Dc=(e,t)=>{U1(e.inputs);let r=Y1(e.inputs,t);e.compute(K1(e.inputs,r),{inputs:[0]})}}),Fa,es,ts,rs,as,Z1,Q1,ns,is,Pc,Vc,ss,Lc,qc,os,Hc,Uc,Wc,Gc,T_=Se(()=>{"use strict";gr(),Qe(),tt(),rt(),Fa=e=>{if(yt.webgpu.validateInputContent&&(!e||e.length!==1))throw new Error("Pool ops requires 1 input.")},es=(e,t,r)=>{let a=t.format==="NHWC",n=e.dims.slice();a&&n.splice(1,0,n.pop());let i=Object.hasOwnProperty.call(t,"dilations"),s=t.kernelShape.slice(),o=t.strides.slice(),l=i?t.dilations.slice():[],c=t.pads.slice();qn.adjustPoolAttributes(r,n,s,o,l,c);let f=qn.computePoolOutputShape(r,n,o,l,s,c,t.autoPad),p=Object.assign({},t);i?Object.assign(p,{kernelShape:s,strides:o,pads:c,dilations:l,cacheKey:t.cacheKey}):Object.assign(p,{kernelShape:s,strides:o,pads:c,cacheKey:t.cacheKey});let _=f.slice();return _.push(_.splice(1,1)[0]),[p,a?_:f]},ts=(e,t)=>{let r=t.format==="NHWC",a=pe.size(e),n=pe.size(t.kernelShape),i=[{type:12,data:a},{type:12,data:n}],s=[{name:"outputSize",type:"u32"},{name:"kernelSize",type:"u32"}];if(t.kernelShape.length<=2){let o=t.kernelShape[t.kernelShape.length-1],l=t.strides[t.strides.length-1],c=t.pads[t.pads.length/2-1],f=t.pads[t.pads.length-1],p=!!(c+f);i.push({type:12,data:o},{type:12,data:l},{type:12,data:c},{type:12,data:f}),s.push({name:"kw",type:"u32"},{name:"sw",type:"u32"},{name:"pwStart",type:"u32"},{name:"pwEnd",type:"u32"});let _=!1;if(t.kernelShape.length===2){let S=t.kernelShape[t.kernelShape.length-2],y=t.strides[t.strides.length-2],I=t.pads[t.pads.length/2-2],M=t.pads[t.pads.length-2];_=!!(I+M),i.push({type:12,data:S},{type:12,data:y},{type:12,data:I},{type:12,data:M}),s.push({name:"kh",type:"u32"},{name:"sh",type:"u32"},{name:"phStart",type:"u32"},{name:"phEnd",type:"u32"})}return[i,s,!0,p,_]}else{if(r)throw new Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let o=pe.computeStrides(t.kernelShape);i.push({type:12,data:o},{type:12,data:t.pads},{type:12,data:t.strides}),s.push({name:"kernelStrides",type:"u32",length:o.length},{name:"pads",type:"u32",length:t.pads.length},{name:"strides",type:"u32",length:t.strides.length});let l=t.pads.reduce((c,f)=>c+f);return[i,s,!!l,!1,!1]}},rs=(e,t,r,a,n,i,s,o,l,c,f,p)=>{let _=n.format==="NHWC",S=t.type.value,y=He("output",t.type.tensor,a);if(n.kernelShape.length<=2){let I="",M="",g="",h=r-(_?2:1);if(f?I=`
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${h}] = indices[${h}] * uniforms.sw - uniforms.pwStart + i;
                  if (xIndices[${h}] < 0 || xIndices[${h}]
                      >= uniforms.x_shape[${h}]) {
                    pad++;
                    continue;
                  }
                  let x_val = x[${t.indicesToOffset("xIndices")}];
                  ${i}
                }`:I=`
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${h}] = indices[${h}] * uniforms.sw - uniforms.pwStart + i;
                  let x_val = x[${t.indicesToOffset("xIndices")}];
                  ${i}
                }`,n.kernelShape.length===2){let b=r-(_?3:2);p?M=`
                for (var j: u32 = 0u; j < uniforms.kh; j++) {
                  xIndices[${b}] = indices[${b}] * uniforms.sh - uniforms.phStart + j;
                  if (xIndices[${b}] < 0 || xIndices[${b}] >= uniforms.x_shape[${b}]) {
                    pad += i32(uniforms.kw);
                    continue;
                  }
              `:M=`
                for (var j: u32 = 0u; j < uniforms.kh; j++) {
                  xIndices[${b}] = indices[${b}] * uniforms.sh - uniforms.phStart + j;
                `,g=`
              }
            `}return`
            ${e.registerUniforms(l).declareVariables(t,y)}

            ${e.mainStart()}
              ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

              let indices = ${y.offsetToIndices("global_idx")};
              var xIndices = ${y.offsetToIndices("global_idx")};

              var value = ${S}(${o});
              var pad = 0;
              ${M}
              ${I}
              ${g}
              ${s}

              output[global_idx] = value;
            }`}else{if(_)throw new Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let I=n.kernelShape.length,M=n.pads.length,g="";return c?g=`
                if (xIndices[j] >= uniforms.x_shape[j]) {
                  pad++;
                  isPad = true;
                  break;
                }
              }
              if (!isPad) {
                let x_val = x[${t.indicesToOffset("xIndices")}];
                ${i}
              }`:g=`
              }
              let x_val = x[${t.indicesToOffset("xIndices")}];
              ${i}
            `,`
            ${e.registerUniforms(l).declareVariables(t,y)}

            ${e.mainStart()}
              ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
              let indices = ${y.offsetToIndices("global_idx")};
              var xIndices = ${y.offsetToIndices("global_idx")};

              var offsets: array<u32, ${I}>;

              var value = ${S}(${o});
              var pad = 0;
              var isPad = false;

              for (var i: u32 = 0u; i < uniforms.kernelSize; i++) {
                var offset = i;
                for (var j = 0u; j < ${I-1}u; j++) {
                  offsets[j] = offset / ${Ue("uniforms.kernelStrides","j",I)};
                  offset -= offsets[j] * ${Ue("uniforms.kernelStrides","j",I)};
                }
                offsets[${I-1}] = offset;

                isPad = false;
                for (var j = ${r-I}u; j < ${r}u; j++) {
                  xIndices[j] = indices[j] * ${Ue("uniforms.strides",`j - ${r-I}u`,I)}
                    + offsets[j - ${r-I}u] - ${Ue("uniforms.pads","j - 2u",M)};
                  ${g}
              }
              ${s}

              output[global_idx] = value;
            }`}},as=e=>`${e.format};${e.ceilMode};${e.autoPad};${e.kernelShape.length}`,Z1=e=>`${as(e)};${e.countIncludePad}`,Q1=e=>`${as(e)};${e.storageOrder};${e.dilations}`,ns=e=>({format:e.format,autoPad:["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][e.auto_pad],ceilMode:e.ceil_mode,kernelShape:e.kernel_shape,strides:e.strides,pads:e.pads}),is=(e,t,r,a)=>{let[n,i]=es(t,a,r),s=be("x",t.dataType,t.dims.length),o=s.type.value,l="value += x_val;",c="";n.countIncludePad?c+=`value /= ${o}(uniforms.kernelSize);`:c+=`value /= ${o}(i32(uniforms.kernelSize) - pad);`;let[f,p,_,S,y]=ts(i,n);f.push(...Fe(t.dims,i));let I=["rank"];return{name:e,shaderCache:{hint:`${a.cacheKey};${_};${S};${y}`,inputDependencies:I},getRunData:()=>({outputs:[{dims:i,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(pe.size(i)/64)},programUniforms:f}),getShaderSource:M=>rs(M,s,t.dims.length,i.length,n,l,c,0,p,_,S,y)}},Pc=e=>{let t=e.count_include_pad!==0,r=ns(e);if(r.ceilMode!==0)throw new Error("using ceil() in shape computation is not yet supported for AveragePool");let a={countIncludePad:t,...r,cacheKey:""};return{...a,cacheKey:Z1(a)}},Vc=(e,t)=>{Fa(e.inputs),e.compute(is("AveragePool",e.inputs[0],!1,t))},ss={autoPad:"",ceilMode:0,countIncludePad:!1,kernelShape:[],strides:[],pads:[],storageOrder:0,dilations:[]},Lc=e=>{let t=e.format;return{format:t,...ss,cacheKey:t}},qc=(e,t)=>{Fa(e.inputs),e.compute(is("GlobalAveragePool",e.inputs[0],!0,t))},os=(e,t,r,a)=>{let[n,i]=es(t,a,r),s=`
      value = max(x_val, value);
    `,o="",l=be("x",t.dataType,t.dims.length),c=["rank"],[f,p,_,S,y]=ts(i,n);return f.push(...Fe(t.dims,i)),{name:e,shaderCache:{hint:`${a.cacheKey};${_};${S};${y}`,inputDependencies:c},getRunData:()=>({outputs:[{dims:i,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(pe.size(i)/64)},programUniforms:f}),getShaderSource:I=>rs(I,l,t.dims.length,i.length,n,s,o,t.dataType===10?-65504:-1e5,p,_,S,y)}},Hc=(e,t)=>{Fa(e.inputs),e.compute(os("MaxPool",e.inputs[0],!1,t))},Uc=e=>{let t=e.storage_order,r=e.dilations,a=ns(e);if(t!==0)throw new Error("column major storage order is not yet supported for MaxPool");if(a.ceilMode!==0)throw new Error("using ceil() in shape computation is not yet supported for MaxPool");let n={storageOrder:t,dilations:r,...a,cacheKey:""};return{...n,cacheKey:Q1(n)}},Wc=e=>{let t=e.format;return{format:t,...ss,cacheKey:t}},Gc=(e,t)=>{Fa(e.inputs),e.compute(os("GlobalMaxPool",e.inputs[0],!0,t))}}),J1,ed,Fc,jc,E_=Se(()=>{"use strict";Qe(),tt(),At(),rt(),J1=(e,t)=>{if(e.length<2||e.length>3)throw new Error("DequantizeLinear requires 2 or 3 inputs.");if(e.length===3&&e[1].dims===e[2].dims)throw new Error("x-scale and x-zero-point must have the same shape.");if(e.length===3&&e[0].dataType!==e[2].dataType)throw new Error("x and x-zero-point must have the same data type.");if(e[0].dataType===6&&e.length>2)throw new Error("In the case of dequantizing int32 there is no zero point.");if(e[1].dims.length!==0&&e[1].dims.length!==1&&e[1].dims.length!==e[0].dims.length)throw new Error("scale input must be a scalar, a 1D tensor, or have the same rank as the input tensor.");if(e.length>2){if(e[0].dataType!==e[2].dataType)throw new Error("x and x-zero-point must have the same data type.");if(e[1].dims.length!==e[2].dims.length)throw new Error("scale and zero-point inputs must have the same rank.");if(!e[1].dims.map((r,a)=>r===e[2].dims[a]).reduce((r,a)=>r&&a,!0))throw new Error("scale and zero-point inputs must have the same shape.")}if(t.blockSize>0){if(e[1].dims.length===0||e[1].dims.length===1&&e[1].dims[0]===1)throw new Error("blockSize must be set only for block quantization.");if(!e[1].dims.map((n,i)=>i===t.axis||n===e[0].dims[i]).reduce((n,i)=>n&&i,!0))throw new Error("For block qunatization, scale input shape to match the input shape except for the axis");if(e[1].dims.length!==e[0].dims.length)throw new Error("For block qunatization the scale input rank must be the same as the x rank.");let r=e[0].dims[t.axis],a=e[1].dims[t.axis];if(t.blockSize<Math.ceil(r/a)||t.blockSize>Math.ceil(r/(a-1)-1))throw new Error("blockSize must be with in the range [ceil(dI / Si), ceil(dI / (Si - 1) - 1)].")}},ed=(e,t)=>{let r=pe.normalizeAxis(t.axis,e[0].dims.length),a=e[0].dataType,n=a===3,i=e[0].dims,s=e[1].dataType,o=pe.size(i),l=a===3||a===2,c=l?[Math.ceil(pe.size(e[0].dims)/4)]:e[0].dims,f=e[1].dims,p=e.length>2?e[2]:void 0,_=p?l?[Math.ceil(pe.size(p.dims)/4)]:p.dims:void 0,S=f.length===0||f.length===1&&f[0]===1,y=S===!1&&f.length===1,I=Tt(o),M=S&&(!l||I===4),g=M?I:1,h=M&&!l?I:1,b=be("input",l?12:a,c.length,h),w=be("scale",s,f.length),d=p?be("zero_point",l?12:a,_.length):void 0,$=He("output",s,i.length,g),R=[b,w];d&&R.push(d);let N=[c,f];p&&N.push(_);let U=[{type:12,data:o/g},{type:12,data:r},{type:12,data:t.blockSize},...Fe(...N,i)],q=W=>{let se=[{name:"output_size",type:"u32"},{name:"axis",type:"u32"},{name:"block_size",type:"u32"}];return`
      ${W.registerUniforms(se).declareVariables(...R,$)}
      ${W.mainStart()}
          ${W.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let output_indices = ${$.offsetToIndices("global_idx")};

          // Set input x
          ${l?`
            let input = ${b.getByOffset("global_idx / 4")};
            let x_vec = ${n?"unpack4xI8(input)":"unpack4xU8(input)"};
            let x_value = ${g===1?"x_vec[global_idx % 4]":"x_vec"};`:`let x_value = ${b.getByOffset("global_idx")};`};

          // Set scale input
          ${S?`let scale_value= ${w.getByOffset("0")}`:y?`
            let scale_index = ${$.indicesGet("output_indices","uniforms.axis")};
            let scale_value= ${w.getByOffset("scale_index")};`:`
            var scale_indices: ${w.type.indices} = output_indices;
            let index = ${w.indicesGet("scale_indices","uniforms.axis")} / uniforms.block_size;
            ${w.indicesSet("scale_indices","uniforms.axis","index")};
            let scale_value= ${w.getByIndices("scale_indices")};`};

          // Set zero-point input
          ${d?S?l?`
                let zero_point_input = ${d.getByOffset("0")};
                let zero_point_vec =  ${n?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value= zero_point_vec[0]`:`let zero_point_value = ${d.getByOffset("0")}`:y?l?`
                let zero_point_index = ${$.indicesGet("output_indices","uniforms.axis")};
                let zero_point_input = ${d.getByOffset("zero_point_index / 4")};
                let zero_point_vec =  ${n?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_index % 4]`:`
                let zero_point_index = ${$.indicesGet("output_indices","uniforms.axis")};
                let zero_point_value = ${d.getByOffset("zero_point_index")};`:l?`
                let zero_point_offset = ${w.indicesToOffset("scale_indices")};
                let zero_point_input = ${d.getByOffset("zero_point_offset / 4")};
                let zero_point_vec = ${n?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_offset % 4];`:`let zero_point_value = ${d.getByIndices("scale_indices")};`:`let zero_point_value = ${l?n?"i32":"u32":b.type.value}(0);`};
      // Compute and write output
      ${$.setByOffset("global_idx",`${$.type.value}(x_value - zero_point_value) * scale_value`)};
      }`};return{name:"DequantizeLinear",shaderCache:{hint:t.cacheKey,inputDependencies:d?["rank","rank","rank"]:["rank","rank"]},getShaderSource:q,getRunData:()=>({outputs:[{dims:i,dataType:s}],dispatchGroup:{x:Math.ceil(o/g/64),y:1,z:1},programUniforms:U})}},Fc=(e,t)=>{J1(e.inputs,t),e.compute(ed(e.inputs,t))},jc=e=>_t({axis:e.axis,blockSize:e.blockSize})}),td,rd,Xc,I_=Se(()=>{"use strict";gr(),Qe(),rt(),td=(e,t,r)=>{let a=e===t,n=e<t&&r<0,i=e>t&&r>0;if(a||n||i)throw new Error("Range these inputs' contents are invalid.")},rd=(e,t,r,a)=>{let n=Math.abs(Math.ceil((t-e)/r)),i=[n],s=n,o=[{type:12,data:s},{type:a,data:e},{type:a,data:r},...Fe(i)],l=c=>{let f=He("output",a,i.length),p=f.type.value,_=[{name:"outputSize",type:"u32"},{name:"start",type:p},{name:"delta",type:p}];return`
        ${c.registerUniforms(_).declareVariables(f)}
        ${c.mainStart()}
        ${c.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        output[global_idx] = uniforms.start + ${p}(global_idx) * uniforms.delta;
      }`};return{name:"Range",shaderCache:{hint:`${a}`},getShaderSource:l,getRunData:()=>({outputs:[{dims:i,dataType:a}],dispatchGroup:{x:Math.ceil(s/64)},programUniforms:o})}},Xc=e=>{let t=0,r=0,a=0;e.inputs[0].dataType===6?(t=e.inputs[0].getInt32Array()[0],r=e.inputs[1].getInt32Array()[0],a=e.inputs[2].getInt32Array()[0]):e.inputs[0].dataType===1&&(t=e.inputs[0].getFloat32Array()[0],r=e.inputs[1].getFloat32Array()[0],a=e.inputs[2].getFloat32Array()[0]),yt.webgpu.validateInputContent&&td(t,r,a),e.compute(rd(t,r,a,e.inputs[0].dataType),{inputs:[]})}}),ad,us,ls,nd,Kc,Yc,A_=Se(()=>{"use strict";Qe(),tt(),At(),rt(),ad=(e,t,r,a)=>{if(e!=="none"&&a!=="i32"&&a!=="u32"&&a!=="f32")throw new Error(`Input ${a} is not supported with reduction ${e}.`);let n=`{
                var oldValue = 0;
                loop {
                  let newValueF32 =`,i=`;
                  let newValue = bitcast<i32>(newValueF32);
                  let res = atomicCompareExchangeWeak(&${t}, oldValue, newValue);
                  if res.exchanged {
                    break;
                  }
                  oldValue = res.old_value;
                }
              }`;switch(e){case"none":return`${t}=${r};`;case"add":return a==="i32"||a==="u32"?`atomicAdd(&${t}, bitcast<${a}>(${r}));`:`
              ${n}bitcast<${a}>(oldValue) + (${r})${i}`;case"max":return a==="i32"||a==="u32"?`atomicMax(&${t}, bitcast<${a}>(${r}));`:`
                ${n}max(bitcast<f32>(oldValue), (${r}))${i}`;case"min":return a==="i32"||a==="u32"?`atomicMin(&${t}, bitcast<${a}>(${r}));`:`${n}min(bitcast<${a}>(oldValue), (${r}))${i}`;case"mul":return`${n}(bitcast<${a}>(oldValue) * (${r}))${i}`;default:throw new Error(`Reduction ${e} is not supported.`)}},us=(e,t)=>`${e===1?`
    let element_count_dim = uniforms.output_strides;
    let dim_value = uniforms.output_shape;`:`
    let element_count_dim = uniforms.output_strides[${t?"i - indices_start":"i"}];
    let dim_value = uniforms.output_shape[${t?"i - indices_start":"i"} + uniforms.last_index_dimension];`}
    
    if (index >= 0) {
      if (index >= i32(dim_value)) {
        index = i32(dim_value - 1);
      }
    } else {
      if (index < -i32(dim_value)) {
        index = 0;
      } else {
        index += i32(dim_value);
      }
    }
    data_offset += u32((u32(index) * element_count_dim));`,ls=(e,t,r)=>`for (var i = 0u; i < uniforms.num_updates_elements; i++) {
        let value = updates[uniforms.num_updates_elements * ${r?"global_idx":"idx"} + i];
        ${ad(e.reduction,"output[data_offset + i]","value",t)}
      }`,nd=(e,t)=>{let r=e[0].dims,a=e[1].dims,n=r,i=1,s=Math.ceil(pe.size(a)/i),o=a[a.length-1],l=pe.sizeFromDimension(r,o),c=pe.sizeFromDimension(a,0)/o,f=[{type:12,data:s},{type:12,data:o},{type:12,data:l},...Fe(e[1].dims,e[2].dims,n)],p=_=>{let S=be("indices",e[1].dataType,e[1].dims.length),y=be("updates",e[2].dataType,e[2].dims.length,i),I=t.reduction!=="none"&&t.reduction!==""?xp("output",e[0].dataType,n.length):He("output",e[0].dataType,n.length,i);return`
      ${_.registerUniform("output_size","u32").registerUniform("last_index_dimension","u32").registerUniform("num_updates_elements","u32").declareVariables(S,y,I)}
      ${_.mainStart()}
        ${_.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
  var hasDuplicates = false;
  if (${t.reduction==="none"}) {
    for (var i = 0; i < ${c}; i = i + 1) {
      for (var j = i + 1; j < ${c}; j = j + 1) {
        var index_i = i32(indices[i].x);
        var index_j = i32(indices[j].x);
        if (index_i == index_j) {
          hasDuplicates = true;
          break;
        }
      }
      if (hasDuplicates) {
        break;
      }
    }
  }

  if (${t.reduction==="none"} && hasDuplicates) {
    if (global_idx != 0u) {
      return;
    }
    // Process each index-update pair individually when duplicates exist
    for (var idx = 0u; idx < ${c}u; idx++) {
      var data_offset = 0u;
      for (var i = 0u; i < uniforms.last_index_dimension; i++) {
        var index = i32(indices[idx * uniforms.last_index_dimension + i].x);
        ${us(r.length,!1)}
      }
      ${ls(t,I.type.value,!1)}
    }
    return;
  }

  var data_offset = 0u;
  var indices_start = uniforms.last_index_dimension * global_idx;
  var indices_end = indices_start + uniforms.last_index_dimension;
  for (var i = indices_start; i < indices_end; i++) {
    var index = i32(indices[i].x);
    ${us(r.length,!0)}
  }
  ${ls(t,I.type.value,!0)}
  }`};return{name:"ScatterND",shaderCache:{hint:`${t.cacheKey}_${t.reduction}`,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(s/64)},programUniforms:f}),getShaderSource:p}},Kc=e=>_t({reduction:e.reduction}),Yc=(e,t)=>{e.compute(nd(e.inputs,t),{inputs:[e.inputs[1],e.inputs[2]],outputs:[]})}}),id,sd,od,ds,ud,ld,dd,pd,fd,cd,hd,_d,ps,md,gd,bd,yd,wd,Zc,Qc,B_=Se(()=>{"use strict";Qe(),tt(),At(),rt(),id=(e,t)=>{if(e.every(r=>r>0||(()=>{throw new Error("Resize requires scales input values to be positive")})),e.length>0){if(t.mode==="linear"){if(!(e.length===2||e.length===3||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1||e.length===5&&e[0]===1&&e[1]===1))throw new Error(`For linear mode, Resize requires scales to be 2D, 3D, 4D with either two outermost or one innermost and
            one outermost scale values equal to 1, or 5D with two outermost scale values equal to 1`)}else if(t.mode==="cubic"&&!(e.length===2||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1))throw new Error("Resize requires scales input size to be 2 or 4 for cubic mode")}},sd=(e,t,r)=>{t.every(n=>n>=0&&n<r||(()=>{throw new Error("Resize requires axes input values to be positive and less than rank")}));let a=new Array(r).fill(1);return t.forEach((n,i)=>a[n]=e[i]),a},od=(e,t,r,a,n,i)=>{let[s,o,l]=r>10?[1,2,3]:[-1,e.length>1?1:-1,-1],c=e[0].dims.length;if(s>0&&e.length>s&&e[s].dims.length>0)e[s].getFloat32Array().forEach(f=>i.push(f));else if(t.coordinateTransformMode==="tf_crop_and_resize")throw new Error("Resize requires RoI input to be specified when coordinateTransformMode is tfCropAndResize");if(o>0&&e.length>o&&e[o].dims.length===1&&e[o].dims[0]>0){if(e[o].getFloat32Array().forEach(f=>a.push(f)),a.length!==0&&a.length!==c&&r>=18&&a.length!==t.axes.length)throw new Error("Resize requires scales input size to be same as input rank or axes size for opset 18 and up");id(a,t),t.axes.length>0&&sd(a,t.axes,c).forEach((f,p)=>a[p]=f)}if(l>0&&e.length>l&&e[l].dims.length===1&&e[l].dims[0]>0&&(e[l].getBigInt64Array().forEach(f=>n.push(Number(f))),n.length!==0&&n.length!==c&&r>=18&&n.length!==t.axes.length))throw new Error("Resize requires sizes input size to be same as input rank or axes size for opset 18 and up");if(t.axes.length>0){if(a.length!==0&&a.length!==t.axes.length)throw new Error('Resize requires "scales" input size to be of axes rank when axes attributes is specified');if(n.length!==0&&n.length!==t.axes.length)throw new Error('Resize requires "sizes" input size to be of rank axes rank when axes attributes is specified')}if(typeof a<"u"&&typeof n<"u"&&a.length>0&&n.length>c)throw new Error("Resize requires only of scales or sizes to be specified")},ds=(e,t,r,a)=>`
  // The whole part and the fractional part are calculated separately due to inaccuracy of floating
  // point division. As an example, f32(21) / f32(7) may evaluate to 2.99... instead of 3, causing an
  // offset-by-one error later in floor().
  let big = (${e}) * (${t});
  let whole = ${a}(big / (${r}));
  let fract = ${a}(big % (${r})) / ${a}(${r});
  return whole + fract;
`,ud=(e,t)=>`fn getOriginalCoordinateFromResizedCoordinate(xResized: u32, xScale: f32, lengthResized: u32,
     lengthOriginal: u32, roiStart: f32, roiEnd: f32) -> ${t} { `+(()=>{switch(e){case"asymmetric":return`
          if (xScale < 1.0 || floor(xScale) != xScale) {
            return ${t}(xResized) / ${t}(xScale);
          } else {
            ${ds("xResized","lengthOriginal","lengthResized",t)}
          }
        `;case"pytorch_half_pixel":return`if (lengthResized > 1) {
                    return (${t}(xResized) + 0.5) / ${t}(xScale) - 0.5;
                  } else {
                    return 0.0;
                  }`;case"tf_half_pixel_for_nn":return`return (${t}(xResized) + 0.5) / ${t}(xScale);`;case"align_corners":return`if (lengthResized == 1) {
                    return 0.0;
                  } else {
                    ${ds("xResized","lengthOriginal - 1","lengthResized - 1",t)}
                  }`;case"tf_crop_and_resize":return`if (lengthResized > 1) {
                    return ${t}(roiStart) * ${t}(lengthOriginal - 1) +
                        (${t}(xResized) * ${t}(roiEnd - roiStart) * ${t}(lengthOriginal - 1)) /
                        ${t}(lengthResized - 1);
                  } else {
                    return 0.5 * ${t}(roiStart + roiEnd) * ${t}(lengthOriginal - 1);
                  }`;case"half_pixel_symmetric":return`const outputWidth = ${t}xScale * ${t}(lengthResized);
                  const adjustment = ${t}(lengthResized) / outputWidth;
                  const center = ${t}(lengthOriginal) / 2;
                  const offset = center * (1 - adjustment);
                  return offset + ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;case"half_pixel":return`return ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;default:throw new Error(`Coordinate transform mode ${e} is not supported`)}})()+"}",ld=(e,t,r)=>`fn getNearestPixelFromOriginal(xOriginal: ${r}, isDownSample: bool) -> ${r} {`+(()=>{switch(e){case"round_prefer_ceil":return"if (fract(xOriginal) == 0.5) {             return ceil(xOriginal);           } else {             return round(xOriginal);           }";case"floor":return"return floor(xOriginal);";case"ceil":return"return ceil(xOriginal);";case"round_prefer_floor":return"if (fract(xOriginal) == 0.5) {                     return floor(xOriginal);                   } else {                     return round(xOriginal);                   }";default:if(t<11)return"if (isDownSample)                     {                       return ceil(xOriginal);                     } else {                       return xOriginal;                     }";throw new Error(`Nearest mode ${e} is not supported`)}})()+"}",dd=(e,t,r)=>{let a=new Array(r).fill(0).concat(new Array(r).fill(1)),n=e.length===0?a:e.slice();return t.length>0?(t.forEach((i,s)=>{a[i]=n[s],a[s+r]=n[t.length+s]}),a):n},pd=(e,t,r,a)=>{let n=[];if(r.length>0)if(a.length>0){if(e.forEach(i=>n.push(i)),Math.max(...a)>e.length)throw new Error("axes is out of bound");a.forEach((i,s)=>n[i]=r[s])}else r.forEach(i=>n.push(i));else{if(t.length===0)throw new Error("Resize requires either scales or sizes.");n=e.map((i,s)=>Math.round(i*t[s]))}return n},fd=(e,t,r)=>{let a=(()=>{switch(r.keepAspectRatioPolicy){case"not_larger":return r.axes.length>0?Math.min(...r.axes.map(i=>t[i]),Number.MAX_VALUE):Math.min(...t,Number.MAX_VALUE);case"not_smaller":return r.axes.length>0?Math.max(...r.axes.map(i=>t[i]),Number.MIN_VALUE):Math.max(...t,Number.MIN_VALUE);default:throw new Error(`Keep aspect ratio policy ${r.keepAspectRatioPolicy} is not supported`)}})();t.fill(1,0,t.length);let n=e.slice();return r.axes.length>0?(r.axes.forEach(i=>t[i]=a),r.axes.forEach(i=>n[i]=Math.round(e[i]*t[i]))):(t.fill(a,0,t.length),n.forEach((i,s)=>n[s]=Math.round(i*t[s]))),n},cd=(e,t,r,a,n)=>`
    fn calculateOriginalIndicesFromOutputIndices(output_indices: ${e.type.indices}) -> array<${e.type.value}, ${r.length}> {
      var original_indices: array<${e.type.value}, ${r.length}>;
      for (var i:u32 = 0; i < ${r.length}; i++) {
        var output_index = ${e.indicesGet("output_indices","i")};
        var scale = ${Ue("uniforms.scales","i",a)};
        var roi_low = ${Ue("uniforms.roi","i",n)};
        var roi_hi = ${Ue("uniforms.roi",`i + ${t.length}`,n)};
        if (scale == 1.0) {
          original_indices[i] = ${e.type.value}(output_index);
        } else {
          var input_shape_i = ${Ue("uniforms.input_shape","i",t.length)};
          var output_shape_i = ${Ue("uniforms.output_shape","i",r.length)};
          original_indices[i] = getOriginalCoordinateFromResizedCoordinate(output_index, scale, output_shape_i,
                                                                           input_shape_i, roi_low, roi_hi);
        }
      }
      return original_indices;
    }`,hd=(e,t,r,a,n,i,s)=>`
    fn calculateInputIndicesFromOutputIndices(output_indices: ${t.type.indices}) -> ${e.type.indices} {
      var input_indices: ${e.type.indices};
      for (var i:u32 = 0; i < ${a.length}; i++) {
        var output_index = ${t.indicesGet("output_indices","i")};
        var input_index: u32;
        var scale = ${Ue("uniforms.scales","i",n)};
        if (scale == 1.0) {
          input_index = output_index;
        } else {
          var roi_low = ${Ue("uniforms.roi","i",i)};
          var roi_hi = ${Ue("uniforms.roi",`i + ${r.length}`,i)};
          var input_shape_i = ${Ue("uniforms.input_shape","i",r.length)};
          var output_shape_i = ${Ue("uniforms.output_shape","i",a.length)};
          var original_idx = getOriginalCoordinateFromResizedCoordinate(output_index, scale, output_shape_i,
                                                                        input_shape_i, roi_low, roi_hi);
          if (!${s} || (original_idx >= 0 && original_idx < ${t.type.value}(input_shape_i))) {
            if (original_idx < 0) {
              input_index = 0;
            } else if (original_idx > ${t.type.value}(input_shape_i - 1)) {
              input_index = input_shape_i - 1;
            } else {
              input_index = u32(getNearestPixelFromOriginal(original_idx, scale < 1));
            }
          } else {
            input_index = u32(original_idx);
          }
        }
        ${e.indicesSet("input_indices","i","input_index")}
      }
      return input_indices;
    }`,_d=(e,t)=>`
    fn checkInputIndices(input_indices: ${e.type.indices}) -> bool {
      for (var i:u32 = 0; i < ${t.length}; i++) {
        var input_index = ${e.indicesGet("input_indices","i")};
        if (input_index < 0 || input_index >= ${Ue("uniforms.input_shape","i",t.length)}) {
          return false;
        }
      }
      return true;
    }`,ps=(e,t,r,a)=>e.rank>a?`
    ${e.indicesSet("input_indices",t,"channel")};
    ${e.indicesSet("input_indices",r,"batch")};
`:"",md=(e,t,r,a,n)=>{let[i,s,o,l]=r.length===2?[-1,0,1,-1]:[0,2,3,1],c=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, row: u32, col: u32) -> ${c} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet("input_indices",s,`max(0, min(row, ${r[s]} - 1))`)};
      ${e.indicesSet("input_indices",o,`max(0, min(col, ${r[o]} - 1))`)};
      ${ps(e,l,i,2)}
      return ${e.getByIndices("input_indices")};
    }

    fn bilinearInterpolation(output_indices: ${t.type.indices}) -> ${c} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var row:${c} = originalIndices[${s}];
      var col:${c} = originalIndices[${o}];
      ${a?`if (row < 0 || row > (${r[s]} - 1) || col < 0 || col > (${r[o]} - 1)) {
        return ${n};
      }`:""};
      row = max(0, min(row, ${r[s]} - 1));
      col = max(0, min(col, ${r[o]} - 1));
      var row1: u32 = u32(row);
      var col1: u32 = u32(col);
      var row2: u32 = u32(row + 1);
      var col2: u32 = u32(col + 1);
      var channel: u32 = ${r.length>2?`u32(originalIndices[${l}])`:"0"};
      var batch: u32 =  ${r.length>2?`u32(originalIndices[${i}])`:"0"};
      var x11: ${c} = getInputValue(batch, channel, row1, col1);
      var x12: ${c} = getInputValue(batch, channel, row1, col2);
      var x21: ${c} = getInputValue(batch, channel, row2, col1);
      var x22: ${c} = getInputValue(batch, channel, row2, col2);
      var dx1: ${c} = abs(row - ${c}(row1));
      var dx2: ${c} = abs(${c}(row2) - row);
      var dy1: ${c} = abs(col - ${c}(col1));
      var dy2: ${c} = abs(${c}(col2) - col);
      if (row1 == row2) {
        dx1 = 0.5;
        dx2 = 0.5;
      }
      if (col1 == col2) {
        dy1 = 0.5;
        dy2 = 0.5;
      }
      return (x11 * dx2 * dy2 + x12 * dx2 * dy1 + x21 * dx1 * dy2 + x22 * dx1 * dy1);
    }`},gd=(e,t,r,a,n,i,s,o,l,c)=>{let f=r.length===2,p=!0,[_,S]=f?[0,1]:p?[2,3]:[1,2],y=e.type.value,I=M=>{let g=M===_?"row":"col";return`
      fn ${g}CubicInterpolation(input_indices: ${e.type.indices}, output_indices: ${t.type.indices}) -> ${y} {
        var output_index = ${t.indicesGet("output_indices",M)};
        var originalIdx: ${y} = getOriginalCoordinateFromResizedCoordinate(output_index, ${n[M]},
        ${a[M]}, ${r[M]}, ${i[M]}, ${i[M]} + ${r.length});
        var fractOriginalIdx: ${y} = originalIdx - floor(originalIdx);
        var coefs = getCubicInterpolationCoefs(fractOriginalIdx);

        if (${o} && (originalIdx < 0 || originalIdx > (${r[M]} - 1))) {
          return ${l};
        }
        var data: array<${y}, 4> = array<${y}, 4>(0.0, 0.0, 0.0, 0.0);
        for (var i: i32 = -1; i < 3; i++) {
          var ${g}: ${y} = originalIdx + ${y}(i);
          if (${g} < 0 || ${g} >= ${r[M]}) {
            ${c?`coefs[i + 1] = 0.0;
                        continue;`:o?`return ${l};`:`${g} = max(0, min(${g}, ${r[M]} - 1));`};
          }
        var input_indices_copy: ${e.type.indices} = input_indices;
          ${e.indicesSet("input_indices_copy",M,`u32(${g})`)};
          data[i + 1] = ${M===_?e.getByIndices("input_indices_copy"):"rowCubicInterpolation(input_indices_copy, output_indices)"};
        }
        return cubicInterpolation1D(data, coefs);
      }`};return`
    ${I(_)};
    ${I(S)};
  fn getCubicInterpolationCoefs(s: ${y}) -> array<${y}, 4> {
    var absS = abs(s);
    var coeffs: array<${y}, 4> = array<${y}, 4>(0.0, 0.0, 0.0, 0.0);
    var oneMinusAbsS: ${y} = 1.0 - absS;
    var twoMinusAbsS: ${y} = 2.0 - absS;
    var onePlusAbsS: ${y} = 1.0 + absS;
    coeffs[0] = ((${s} * onePlusAbsS - 5 * ${s}) * onePlusAbsS + 8 * ${s}) * onePlusAbsS - 4 * ${s};
    coeffs[1] = ((${s} + 2) * absS - (${s} + 3)) * absS * absS + 1;
    coeffs[2] = ((${s} + 2) * oneMinusAbsS - (${s} + 3)) * oneMinusAbsS * oneMinusAbsS + 1;
    coeffs[3] = ((${s} * twoMinusAbsS - 5 * ${s}) * twoMinusAbsS + 8 * ${s}) * twoMinusAbsS - 4 * ${s};
    return coeffs;
  }

  fn cubicInterpolation1D(x: array<${y}, 4>, coefs: array<${y}, 4>) -> ${y} {
    var coefsSum: ${y} = coefs[0] + coefs[1] + coefs[2] + coefs[3];
    return (x[0] * coefs[0] + x[1] * coefs[1]+ x[2] * coefs[2]+ x[3] * coefs[3]) / coefsSum;
  }

  fn bicubicInterpolation(output_indices: ${t.type.indices}) -> ${y} {
    var input_indices: ${e.type.indices} = output_indices;
    return colCubicInterpolation(input_indices, output_indices);
  }
    `},bd=(e,t,r,a,n)=>{let[i,s,o,l,c]=r.length===3?[-1,0,1,2,-1]:[0,2,3,4,1],f=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, depth:u32, height: u32, width: u32) -> ${f} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet("input_indices",s,`max(0, min(depth, ${r[s]} - 1))`)};
      ${e.indicesSet("input_indices",o,`max(0, min(height, ${r[o]} - 1))`)};
      ${e.indicesSet("input_indices",l,`max(0, min(width, ${r[l]} - 1))`)};
      ${ps(e,c,i,3)}
      return ${e.getByIndices("input_indices")};
    }

    fn trilinearInterpolation(output_indices: ${t.type.indices}) -> ${f} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var depth:${f} = originalIndices[${s}];
      var height:${f} = originalIndices[${o}];
      var width:${f} = originalIndices[${l}];
      ${a?`if (depth < 0 || depth > (${r[s]} - 1) || height < 0 || height > (${r[o]} - 1) || width < 0 || (width > ${r[l]} - 1)) {
      return ${n};
        }`:""};

    depth = max(0, min(depth, ${r[s]} - 1));
      height = max(0, min(height, ${r[o]} - 1));
      width = max(0, min(width, ${r[l]} - 1));
      var depth1: u32 = u32(depth);
      var height1: u32 = u32(height);
      var width1: u32 = u32(width);
      var depth2: u32 = u32(depth + 1);
      var height2: u32 = u32(height + 1);
      var width2: u32 = u32(width + 1);
      var channel: u32 = ${r.length>3?`u32(originalIndices[${c}])`:"0"};
      var batch: u32 =  ${r.length>3?`u32(originalIndices[${i}])`:"0"};

      var x111: ${f} = getInputValue(batch, channel, depth1, height1, width1);
      var x112: ${f} = getInputValue(batch, channel, depth1, height1, width2);
      var x121: ${f} = getInputValue(batch, channel, depth1, height2, width1);
      var x122: ${f} = getInputValue(batch, channel, depth1, height2, width2);
      var x211: ${f} = getInputValue(batch, channel, depth2, height1, width1);
      var x212: ${f} = getInputValue(batch, channel, depth2, height1, width2);
      var x221: ${f} = getInputValue(batch, channel, depth2, height2, width1);
      var x222: ${f} = getInputValue(batch, channel, depth2, height2, width2);
      var dx1: ${f} = abs(depth - ${f}(depth1));
      var dx2: ${f} = abs(${f}(depth2) - depth);
      var dy1: ${f} = abs(height - ${f}(height1));
      var dy2: ${f} = abs(${f}(height2) - height);
      var dz1: ${f} = abs(width - ${f}(width1));
      var dz2: ${f} = abs(${f}(width2) - width);
      if (depth1 == depth2) {
        dx1 = 0.5;
        dx2 = 0.5;
      }
      if (height1 == height2) {
        dy1 = 0.5;
        dy2 = 0.5;
      }
      if (width1 == width2) {
        dz1 = 0.5;
        dz2 = 0.5;
      }
      return (x111 * dx2 * dy2 * dz2 + x112 * dx2 * dy2 * dz1 + x121 * dx2 * dy1 *dz2 + x122 * dx2 * dy1 * dz1 +
              x211 * dx1 * dy2 * dz2 + x212 * dx1 * dy2 * dz1 + x221 * dx1 * dy1 *dz2 + x222 * dx1 * dy1 * dz1);
    }`},yd=(e,t,r,a,n,i)=>{let s=e.dims,o=dd(i,t.axes,s.length),l=pd(s,a,n,t.axes),c=a.slice();a.length===0&&(c=s.map((h,b)=>h===0?1:l[b]/h),t.keepAspectRatioPolicy!=="stretch"&&(l=fd(s,c,t)));let f=He("output",e.dataType,l.length),p=be("input",e.dataType,s.length),_=pe.size(l),S=s.length===l.length&&s.every((h,b)=>h===l[b]),y=t.coordinateTransformMode==="tf_crop_and_resize",I=t.extrapolationValue,M=p.type.value,g=h=>`
      ${S?"":`
      ${ud(t.coordinateTransformMode,M)};
      ${(()=>{switch(t.mode){case"nearest":return`
              ${_d(p,s)};
              ${ld(t.nearestMode,r,M)};
              ${hd(p,f,s,l,c.length,o.length,y)};
              `;case"linear":return`
              ${cd(f,s,l,c.length,o.length)};
              ${(()=>{if(s.length===2||s.length===4)return`${md(p,f,s,y,I)}`;if(s.length===3||s.length===5)return`${bd(p,f,s,y,I)}`;throw Error("Linear mode only supports input dims 2, 3, 4 and 5 are supported in linear mode.")})()};
            `;case"cubic":return`
            ${(()=>{if(s.length===2||s.length===4)return`${gd(p,f,s,l,c,o,t.cubicCoeffA,y,t.extrapolationValue,t.excludeOutside)}`;throw Error("Cubic mode only supports input dims 2 and 4 are supported in linear mode.")})()};
            `;default:throw Error("Invalid resize mode")}})()};
      `}
      ${h.registerUniform("output_size","u32").registerUniform("scales","f32",c.length).registerUniform("roi","f32",o.length).declareVariables(p,f)}
      ${h.mainStart()}
        ${h.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
        ${S?"output[global_idx] = input[global_idx];":`
        let output_indices = ${f.offsetToIndices("global_idx")};
        var input_indices: ${p.type.indices};
        ${(()=>{switch(t.mode){case"nearest":return`input_indices = calculateInputIndicesFromOutputIndices(output_indices);
                if (checkInputIndices(input_indices)) {
                  output[global_idx] = ${p.getByIndices("input_indices")};
                } else {
                  output[global_idx] = ${t.extrapolationValue};
                }`;case"linear":return`output[global_idx] = ${s.length===2||s.length===4?"bilinearInterpolation":"trilinearInterpolation"}(output_indices);`;case"cubic":return"output[global_idx] = bicubicInterpolation(output_indices);";default:throw Error(`Unsupported resize mode: ${t.mode}`)}})()};
`}
      }`;return{name:"Resize",shaderCache:{hint:`${t.cacheKey}|${r}|${c.length>0?t.mode==="cubic"?c:c.length:""}|${n.length>0?n:""}|${o.length>0?o:""}|${S}|${t.mode==="nearest"?s.length:s}`,inputDependencies:["rank"]},getShaderSource:g,getRunData:()=>({outputs:[{dims:l,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(_/64)},programUniforms:[{type:12,data:_},{type:1,data:c},{type:1,data:o},...Fe(s,l)]})}},wd=e=>{let t=e.customDataBuffer;return new Uint32Array(t,t.byteOffset,1)[0]},Zc=(e,t)=>{let r=[],a=[],n=[],i=wd(e);if(t.antialias!==0)throw Error("Only default value (0) for Antialias attribute is supported");od(e.inputs,t,i,r,a,n),e.compute(yd(e.inputs[0],t,i,r,a,n),{inputs:[0]})},Qc=e=>{let t=e.antialias,r=e.axes,a=e.coordinateTransformMode,n=e.cubicCoeffA,i=e.excludeOutside!==0,s=e.extrapolationValue,o=e.keepAspectRatioPolicy,l=e.mode,c=e.nearestMode===""?"simple":e.nearestMode;return _t({antialias:t,axes:r,coordinateTransformMode:a,cubicCoeffA:n,excludeOutside:i,extrapolationValue:s,keepAspectRatioPolicy:o,mode:l,nearestMode:c})}}),vd,$d,Jc,R_=Se(()=>{"use strict";Qe(),tt(),rt(),vd=e=>{if(!e||e.length<3)throw new Error("layerNorm requires at least 3 inputs.");let t=e[0],r=e[1],a=e[2];if(t.dataType!==r.dataType||t.dataType!==a.dataType)throw new Error("All inputs must have the same data type");if(t.dims.length!==3&&t.dims.length!==2)throw new Error("Input must be 2D or 3D");if(r.dims.length!==3&&r.dims.length!==2)throw new Error("Skip must be 2D or 3D");let n=t.dims[t.dims.length-1],i=t.dims[t.dims.length-2];if(r.dims[r.dims.length-1]!==n)throw new Error("Skip must have the same hidden size as input");if(r.dims[r.dims.length-2]!==i)throw new Error("Skip must have the same sequence length as input");if(a.dims.length!==1)throw new Error("Gamma must be 1D");if(a.dims[a.dims.length-1]!==n)throw new Error("Gamma must have the same hidden size as input");if(e.length>3){let s=e[3];if(s.dims.length!==1)throw new Error("Beta must be 1D");if(s.dims[s.dims.length-1]!==n)throw new Error("Beta must have the same hidden size as input")}if(e.length>4){let s=e[4];if(s.dims.length!==1)throw new Error("Bias must be 1D");if(s.dims[s.dims.length-1]!==n)throw new Error("Bias must have the same hidden size as input")}},$d=(e,t,r,a)=>{let n=t.simplified,i=e[0].dims,s=pe.size(i),o=i,l=s,c=i.slice(-1)[0],f=a?i.slice(0,-1).concat(1):[],p=!n&&e.length>3,_=e.length>4,S=a&&r>1,y=a&&r>2,I=r>3,M=64,g=Tt(c),h=[{type:12,data:l},{type:12,data:g},{type:12,data:c},{type:1,data:t.epsilon}],b=d=>{let $=[{name:"output_size",type:"u32"},{name:"components",type:"u32"},{name:"hidden_size",type:"u32"},{name:"epsilon",type:"f32"}],R=[be("x",e[0].dataType,e[0].dims,g),be("skip",e[1].dataType,e[1].dims,g),be("gamma",e[2].dataType,e[2].dims,g)];p&&R.push(be("beta",e[3].dataType,e[3].dims,g)),_&&R.push(be("bias",e[4].dataType,e[4].dims,g)),R.push(He("output",e[0].dataType,o,g)),S&&R.push(He("mean_output",1,f)),y&&R.push(He("inv_std_output",1,f)),I&&R.push(He("input_skip_bias_sum",e[0].dataType,o,g));let N=Nt(e[0].dataType),U=Nt(1,g);return`

      ${d.registerUniforms($).declareVariables(...R)}
      var<workgroup> sum_shared : array<${U}, ${M}>;
      var<workgroup> sum_squared_shared : array<${U}, ${M}>;

      ${d.mainStart([M,1,1])}
        let ix = local_id.x;
        let iy = global_id.x / ${M};

        let hidden_size_vectorized: u32 = uniforms.hidden_size / uniforms.components;
        var stride = hidden_size_vectorized / ${M};
        let offset = ix * stride + iy * hidden_size_vectorized;
        let offset1d = stride * ix;
        if (ix == ${M-1}) {
          stride = hidden_size_vectorized - stride * ix;
        }
        for (var i: u32 = 0; i < stride; i++) {
          let skip_value = skip[offset + i];
          let bias_value = ${_?"bias[offset1d + i]":N+"(0.0)"};
          let input_value = x[offset + i];
          let value = input_value + skip_value + bias_value;
          ${I?"input_skip_bias_sum[offset + i] = value;":""}
          output[offset + i] = value;
          let f32_value = ${va(N,g,"value")};
          sum_shared[ix] += f32_value;
          sum_squared_shared[ix] += f32_value * f32_value;
        }
        workgroupBarrier();

        var reduce_size : u32 = ${M};
        for (var curr_size = reduce_size >> 1;  curr_size > 0; curr_size = reduce_size >> 1) {
          reduce_size = curr_size + (reduce_size & 1);
          if (ix < curr_size) {
            sum_shared[ix] += sum_shared[ix + reduce_size];
            sum_squared_shared[ix] += sum_squared_shared[ix + reduce_size];
          }
          workgroupBarrier();
        }

        let sum = sum_shared[0];
        let square_sum = sum_squared_shared[0];
        let mean = ${Lr("sum",g)} / f32(uniforms.hidden_size);
        let inv_std_dev = inverseSqrt(${Lr("square_sum",g)} / f32(uniforms.hidden_size) ${n?"":"- mean * mean"} + uniforms.epsilon);
        ${S?"mean_output[global_idx] = mean;":""}
        ${y?"inv_std_output[global_idx] = inv_std_dev;":""}

        for (var i: u32 = 0; i < stride; i++) {
          output[offset + i] = (output[offset + i] ${n?"":`- ${N}(mean)`}) *
            ${N}(inv_std_dev) * gamma[offset1d + i]
            ${p?"+ beta[offset1d + i]":""};
        }
      }`},w=[{dims:o,dataType:e[0].dataType}];return r>1&&w.push({dims:f,dataType:1}),r>2&&w.push({dims:f,dataType:1}),r>3&&w.push({dims:i,dataType:e[0].dataType}),{name:"SkipLayerNormalization",shaderCache:{hint:`${g};${S};${y};${I}`,inputDependencies:e.map((d,$)=>"type")},getShaderSource:b,getRunData:()=>({outputs:w,dispatchGroup:{x:Math.ceil(l/c)},programUniforms:h})}},Jc=(e,t)=>{vd(e.inputs);let r=[0];e.outputCount>1&&r.push(-3),e.outputCount>2&&r.push(-3),e.outputCount>3&&r.push(3),e.compute($d(e.inputs,t,e.outputCount,!1),{outputs:r})}}),xd,ja,Sd,fs,kd,Td,e0,t0,M_=Se(()=>{"use strict";Qe(),tt(),At(),rt(),xd=(e,t)=>{if(!e||e.length<1)throw new Error("too few inputs");if(t.axes.length!==0){if(t.axes.length!==t.starts.length||t.axes.length!==t.ends.length)throw new Error("axes, starts and ends must have the same length")}else if(t.starts.length!==t.ends.length)throw new Error("starts and ends must have the same length");e.slice(1).forEach((r,a)=>{if(e[a+1].dataType!==6&&e[a+1].dataType!==7)throw new Error(`Input ${a} must be an array of int32 or int64`)})},ja=(e,t)=>{let r=[];if(e.length>t)if(e[t].dataType===7)e[t].getBigInt64Array().forEach(a=>r.push(Number(a)));else if(e[t].dataType===6)e[t].getInt32Array().forEach(a=>r.push(Number(a)));else throw new Error(`Input ${t} must be an array of int32 or int64`);return r},Sd=(e,t)=>{if(e.length>1){let r=ja(e,1),a=ja(e,2),n=ja(e,3);return n.length===0&&(n=[...Array(e[0].dims.length).keys()]),_t({starts:r,ends:a,axes:n})}else return t},fs=(e,t,r,a,n)=>{let i=e;return e<0&&(i+=r[a[t]]),n[t]<0?Math.max(0,Math.min(i,r[a[t]]-1)):Math.max(0,Math.min(i,r[a[t]]))},kd=(e,t,r)=>`fn calculateInputIndices(output_indices: ${t.type.indices}) -> ${e.type.indices} {
          var input_indices: ${e.type.indices};
          var carry = 0u;
          for (var i = ${r.length}; i >= 0; i--) {
            let input_shape_i = ${Ue("uniforms.input_shape","i",r.length)};
            let steps_i = ${Ue("uniforms.steps","i",r.length)};
            let signs_i = ${Ue("uniforms.signs","i",r.length)};
            let starts_i = ${Ue("uniforms.starts","i",r.length)};
            var output_index = ${t.indicesGet("output_indices","i")};
            var input_index = output_index * steps_i + starts_i + carry;
            carry = input_index / input_shape_i;
            input_index = input_index % input_shape_i;
            if (signs_i < 0) {
              input_index = input_shape_i - input_index - 1u + starts_i;
            }
            ${e.indicesSet("input_indices","i","input_index")};
          }
          return input_indices;
      }`,Td=(e,t)=>{let r=e[0].dims,a=pe.size(r),n=t.axes.length>0?pe.normalizeAxes(t.axes,r.length):[...Array(r.length).keys()],i=ja(e,4);i.forEach(g=>g!==0||(()=>{throw new Error("step cannot be 0")})),i.length===0&&(i=Array(n.length).fill(1));let s=t.starts.map((g,h)=>fs(g,h,r,n,i)),o=t.ends.map((g,h)=>fs(g,h,r,n,i));if(n.length!==s.length||n.length!==o.length)throw new Error("start, ends and axes should have the same number of elements");if(n.length!==r.length)for(let g=0;g<r.length;++g)n.includes(g)||(s.splice(g,0,0),o.splice(g,0,r[g]),i.splice(g,0,1));let l=i.map(g=>Math.sign(g));i.forEach((g,h,b)=>{if(g<0){let w=(o[h]-s[h])/g,d=s[h],$=d+w*i[h];s[h]=$,o[h]=d,b[h]=-g}});let c=r.slice(0);n.forEach((g,h)=>{c[g]=Math.ceil((o[g]-s[g])/i[g])});let f={dims:c,dataType:e[0].dataType},p=He("output",e[0].dataType,c.length),_=be("input",e[0].dataType,e[0].dims.length),S=pe.size(c),y=[{name:"outputSize",type:"u32"},{name:"starts",type:"u32",length:s.length},{name:"signs",type:"i32",length:l.length},{name:"steps",type:"u32",length:i.length}],I=[{type:12,data:S},{type:12,data:s},{type:6,data:l},{type:12,data:i},...Fe(e[0].dims,c)],M=g=>`
      ${g.registerUniforms(y).declareVariables(_,p)}
        ${kd(_,p,r)}
        ${g.mainStart()}
          ${g.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
          let output_indices = ${p.offsetToIndices("global_idx")};
          let input_indices = calculateInputIndices(output_indices);
          ${p.setByOffset("global_idx",_.getByIndices("input_indices"))}
      }`;return{name:"Slice",shaderCache:{hint:`${l.length}_${s.length}_${i.length}`,inputDependencies:["rank"]},getShaderSource:M,getRunData:()=>({outputs:[f],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:I})}},e0=(e,t)=>{xd(e.inputs,t);let r=Sd(e.inputs,t);e.compute(Td(e.inputs,r),{inputs:[0]})},t0=e=>{let t=e.starts,r=e.ends,a=e.axes;return _t({starts:t,ends:r,axes:a})}}),Ed,Id,r0,a0,C_=Se(()=>{"use strict";Qe(),tt(),At(),qr(),rt(),Ed=e=>{if(!e||e.length!==1)throw new Error("Softmax op requires 1 input.")},Id=(e,t)=>{let r=e.inputs[0],a=r.dims,n=pe.size(a),i=a.length,s=pe.normalizeAxis(t.axis,i),o=s<a.length-1,l,c=[];o?(c=Array.from({length:i},(R,N)=>N),c[s]=i-1,c[i-1]=s,l=e.compute(rr(r,c),{inputs:[r],outputs:[-1]})[0]):l=r;let f=l.dims,p=f[i-1],_=n/p,S=Tt(p),y=p/S,I=64;_===1&&(I=256);let M=(R,N)=>N===4?`max(max(${R}.x, ${R}.y), max(${R}.z, ${R}.w))`:N===2?`max(${R}.x, ${R}.y)`:N===3?`max(max(${R}.x, ${R}.y), ${R}.z)`:R,g=be("x",l.dataType,l.dims,S),h=He("result",l.dataType,l.dims,S),b=g.type.value,w=Nt(l.dataType)==="f32"?`var threadMax = ${b}(-3.402823e+38f);`:`var threadMax = ${b}(-65504.0h);`,d=R=>`
      var<workgroup> rowMaxShared : ${b};
      var<workgroup> rowSumShared : ${b};
      var<workgroup> threadShared : array<${b}, ${I}>;

      fn getValue(row: i32, col: i32, row_stride: i32) -> ${b} {
        let index = row * row_stride + col;
        return x[index];
      }

      fn setValue(row: i32, col: i32, row_stride: i32, value: ${b}) {
        let index = row * row_stride + col;
        result[index] = value;
      }
      ${R.registerUniform("packedCols","i32").declareVariables(g,h)}
      ${R.mainStart(I)}
        let gindex = i32(global_idx);
        let lindex = i32(local_idx);
        const wg = ${I};
        let row = gindex / wg;
        let cols = uniforms.packedCols;
        let row_stride : i32 = uniforms.packedCols;

        // find the rows max
        ${w}
        for (var col = lindex; col < cols; col += wg) {
          let value = getValue(row, col, row_stride);
          threadMax = max(threadMax, value);
        }
        if (lindex < cols) {
          threadShared[lindex] = threadMax;
        }
        workgroupBarrier();

        var reduceSize = min(cols, wg);
        for (var currSize = reduceSize >> 1;  currSize > 0; currSize = reduceSize >> 1) {
          reduceSize = currSize + (reduceSize & 1);
          if (lindex < currSize) {
            threadShared[lindex] = max(threadShared[lindex], threadShared[lindex + reduceSize]);
          }
          workgroupBarrier();
        }
        if (lindex == 0) {
          rowMaxShared = ${b}(${M("threadShared[0]",S)});
        }
        workgroupBarrier();

        // find the rows sum
        var threadSum = ${b}(0.0);
        for (var col = lindex; col < cols; col += wg) {
          let subExp = exp(getValue(row, col, row_stride) - rowMaxShared);
          threadSum += subExp;
        }
        threadShared[lindex] = threadSum;
        workgroupBarrier();

        for (var currSize = wg >> 1;  currSize > 0; currSize = currSize >> 1) {
          if (lindex < currSize) {
            threadShared[lindex] = threadShared[lindex] + threadShared[lindex + currSize];
          }
          workgroupBarrier();
        }
        if (lindex == 0) {
          rowSumShared = ${b}(${Lr("threadShared[0]",S)});
        }
        workgroupBarrier();

        // calculate final value for each element in the row
        for (var col = lindex; col < cols; col += wg) {
          let value = exp(getValue(row, col, row_stride) - rowMaxShared) / rowSumShared;
          setValue(row, col, row_stride, value);
        }
      }`,$=e.compute({name:"Softmax",shaderCache:{hint:`${S};${I}`,inputDependencies:["type"]},getRunData:()=>({outputs:[{dims:f,dataType:l.dataType}],dispatchGroup:{x:_},programUniforms:[{type:6,data:y}]}),getShaderSource:d},{inputs:[l],outputs:[o?-1:0]})[0];o&&e.compute(rr($,c),{inputs:[$]})},r0=(e,t)=>{Ed(e.inputs),Id(e,t)},a0=e=>_t({axis:e.axis})}),cs,Ad,Bd,Rd,n0,z_=Se(()=>{"use strict";Qe(),tt(),rt(),cs=e=>Array.from(e.getBigInt64Array(),Number),Ad=e=>{if(!e||e.length!==2)throw new Error("Tile requires 2 inputs.");if(e[0].dataType!==1&&e[0].dataType!==10&&e[0].dataType!==6&&e[0].dataType!==12)throw new Error("Tile only support float, float16, int32, and uint32 data types");if(e[1].dataType!==7)throw new Error("Tile `repeats` input should be of int64 data type");if(e[1].dims.length!==1)throw new Error("Tile `repeats` input should be 1-D");if(cs(e[1]).length!==e[0].dims.length)throw new Error("Tile `repeats` input should have same number of elements as rank of input data tensor")},Bd=(e,t)=>{let r=[];for(let a=0;a<e.length;++a)r.push(e[a]*t[a]);return r},Rd=(e,t)=>{let r=e[0].dims,a=t??cs(e[1]),n=Bd(r,a),i=pe.size(n),s=e[0].dataType,o=be("input",s,r.length),l=He("output",s,n.length),c=f=>`
      const inputShape = ${o.indices(...r)};
      ${f.registerUniform("output_size","u32").declareVariables(o,l)}
      ${f.mainStart()}
      ${f.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let output_indices = ${l.offsetToIndices("global_idx")};
      var input_indices: ${o.type.indices};
      for (var i = 0; i < ${r.length}; i++) {
        let input_dim_i = ${o.indicesGet("uniforms.input_shape","i")};
        let input_dim_value = ${l.indicesGet("output_indices","i")}  % input_dim_i;

        ${o.indicesSet("input_indices","i","input_dim_value")}
      }
      ${l.setByOffset("global_idx",o.getByIndices("input_indices"))}
    }`;return{name:"Tile",shaderCache:{hint:`${a}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(i/64)},programUniforms:[{type:12,data:i},...Fe(e[0].dims,n)]}),getShaderSource:c}},n0=e=>{Ad(e.inputs),e.compute(Rd(e.inputs),{inputs:[0]})}}),Md,Cd,i0,O_=Se(()=>{"use strict";Qe(),tt(),rt(),Md=(e,t,r,a,n)=>{let i=He("output_data",n,r.length,4),s=be("a_data",t[1].dataType,t[1].dims.length,4),o=be("b_data",t[2].dataType,t[2].dims.length,4),l=be("c_data",t[0].dataType,t[0].dims.length,4),c,f=(p,_,S)=>`select(${_}, ${p}, ${S})`;if(!a)c=i.setByOffset("global_idx",f(s.getByOffset("global_idx"),o.getByOffset("global_idx"),l.getByOffset("global_idx")));else{let p=(_,S,y="")=>{let I=`a_data[index_a${S}][component_a${S}]`,M=`b_data[index_b${S}][component_b${S}]`,g=`bool(c_data[index_c${S}] & (0xffu << (component_c${S} * 8)))`;return`
            let output_indices${S} = ${i.offsetToIndices(`global_idx * 4u + ${S}u`)};
            let offset_a${S} = ${s.broadcastedIndicesToOffset(`output_indices${S}`,i)};
            let offset_b${S} = ${o.broadcastedIndicesToOffset(`output_indices${S}`,i)};
            let offset_c${S} = ${l.broadcastedIndicesToOffset(`output_indices${S}`,i)};
            let index_a${S} = offset_a${S} / 4u;
            let index_b${S} = offset_b${S} / 4u;
            let index_c${S} = offset_c${S} / 4u;
            let component_a${S} = offset_a${S} % 4u;
            let component_b${S} = offset_b${S} % 4u;
            let component_c${S} = offset_c${S} % 4u;
            ${_}[${S}] = ${y}(${f(I,M,g)});
          `};n===9?c=`
            var data = vec4<u32>(0);
            ${p("data",0,"u32")}
            ${p("data",1,"u32")}
            ${p("data",2,"u32")}
            ${p("data",3,"u32")}
            output_data[global_idx] = dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(data));`:c=`
            ${p("output_data[global_idx]",0)}
            ${p("output_data[global_idx]",1)}
            ${p("output_data[global_idx]",2)}
            ${p("output_data[global_idx]",3)}
          `}return`
        ${e.registerUniform("vec_size","u32").declareVariables(l,s,o,i)}
        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${c}
      }`},Cd=e=>{let t=e[1].dims,r=e[2].dims,a=e[0].dims,n=e[1].dataType,i=!(pe.areEqual(t,r)&&pe.areEqual(r,a)),s=t,o=pe.size(t);if(i){let c=$a.calcShape($a.calcShape(t,r,!1),a,!1);if(!c)throw new Error("Can't perform where op on the given tensors");s=c,o=pe.size(s)}let l=Math.ceil(o/4);return{name:"Where",shaderCache:{inputDependencies:["rank","rank","rank"]},getShaderSource:c=>Md(c,e,s,i,n),getRunData:()=>({outputs:[{dims:s,dataType:n}],dispatchGroup:{x:Math.ceil(o/64/4)},programUniforms:[{type:12,data:l},...Fe(a,t,r,s)]})}},i0=e=>{e.compute(Cd(e.inputs))}}),s0,N_=Se(()=>{"use strict";Y2(),Xs(),Z2(),Q2(),J2(),e_(),t_(),s_(),u_(),l_(),d_(),p_(),f_(),c_(),h_(),__(),m_(),g_(),b_(),y_(),w_(),v_(),$_(),x_(),S_(),kc(),k_(),T_(),E_(),I_(),A_(),js(),B_(),Bc(),R_(),M_(),C_(),Ic(),z_(),qr(),Ks(),O_(),s0=new Map([["Abs",[Qp]],["Acos",[Jp]],["Acosh",[ef]],["Add",[Of]],["ArgMax",[Xp,Ss]],["ArgMin",[jp,Ss]],["Asin",[tf]],["Asinh",[rf]],["Atan",[af]],["Atanh",[nf]],["Attention",[Kp]],["AveragePool",[Vc,Pc]],["BatchNormalization",[Yp]],["BiasAdd",[Zp]],["BiasSplitGelu",[zf]],["Cast",[of,sf]],["Ceil",[lf]],["Clip",[uf]],["Concat",[Gf,Ff]],["Conv",[Bs,As]],["ConvTranspose",[rc,tc]],["Cos",[df]],["Cosh",[pf]],["CumSum",[ac,nc]],["DepthToSpace",[ic,sc]],["DequantizeLinear",[Fc,jc]],["Div",[Nf]],["Einsum",[oc,uc]],["Elu",[ff,Qa]],["Equal",[Df]],["Erf",[cf]],["Exp",[hf]],["Expand",[lc]],["FastGelu",[dc]],["Floor",[_f]],["FusedConv",[Bs,As]],["Gather",[fc,pc]],["GatherElements",[bc,gc]],["GatherBlockQuantized",[_c,mc]],["GatherND",[cc,hc]],["Gelu",[mf]],["Gemm",[wc,yc]],["GlobalAveragePool",[qc,Lc]],["GlobalMaxPool",[Gc,Wc]],["Greater",[qf]],["GreaterOrEqual",[Uf]],["GridSample",[vc,$c]],["GroupQueryAttention",[Rc]],["HardSigmoid",[Sf,xf]],["InstanceNormalization",[Mc]],["LayerNormalization",[Cc]],["LeakyRelu",[gf,Qa]],["Less",[Hf]],["LessOrEqual",[Wf]],["Log",[Mf]],["MatMul",[zc]],["MatMulNBits",[Oc,Nc]],["MaxPool",[Hc,Uc]],["Mul",[Pf]],["MultiHeadAttention",[Sc,xc]],["Neg",[yf]],["Not",[bf]],["Pad",[Dc]],["Pow",[Vf]],["QuickGelu",[Cf,Qa]],["Range",[Xc]],["Reciprocal",[wf]],["ReduceMin",[Hp]],["ReduceMean",[Dp]],["ReduceMax",[qp]],["ReduceSum",[Wp]],["ReduceProd",[Up]],["ReduceL1",[Pp]],["ReduceL2",[Vp]],["ReduceLogSum",[Fp]],["ReduceLogSumExp",[Lp]],["ReduceSumSquare",[Gp]],["Relu",[vf]],["Resize",[Zc,Qc]],["RotaryEmbedding",[Ac]],["ScatterND",[Yc,Kc]],["Sigmoid",[$f]],["Sin",[kf]],["Sinh",[Tf]],["Slice",[e0,t0]],["SkipLayerNormalization",[Jc]],["Split",[Tc,Ec]],["Sqrt",[Ef]],["Softmax",[r0,a0]],["Sub",[Lf]],["Tan",[If]],["Tanh",[Af]],["ThresholdedRelu",[Rf,Qa]],["Tile",[n0]],["Transpose",[kp,Tp]],["Where",[i0]]])}),o0,D_=Se(()=>{"use strict";gr(),Mr(),rt(),o0=class{constructor(e){this.backend=e,this.repo=new Map,this.attributesBound=!1}getArtifact(e){return this.repo.get(e)}setArtifact(e,t){this.repo.set(e,t)}run(e,t,r,a,n){Sr(e.programInfo.name);let i=this.backend.device,s=this.backend.getComputePassEncoder();this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2);let o=[];for(let c of t)o.push({binding:o.length,resource:{buffer:c.buffer}});for(let c of r)o.push({binding:o.length,resource:{buffer:c.buffer}});n&&o.push({binding:o.length,resource:n});let l=i.createBindGroup({layout:e.computePipeline.getBindGroupLayout(0),entries:o,label:e.programInfo.name});if(this.backend.sessionStatus==="capturing"){let c={kernelId:this.backend.currentKernelId,computePipeline:e.computePipeline,bindGroup:l,dispatchGroup:a};this.backend.capturedCommandList.get(this.backend.currentSessionId).push(c)}s.setPipeline(e.computePipeline),s.setBindGroup(0,l),s.dispatchWorkgroups(...a),this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2+1),this.backend.pendingDispatchNumber++,(this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber||this.backend.queryType==="at-passes")&&this.backend.endComputePass(),this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber&&this.backend.flush(),mr(e.programInfo.name)}dispose(){}build(e,t){Sr(e.name);let r=this.backend.device,a=[];[{feature:"shader-f16",extension:"f16"},{feature:"subgroups",extension:"subgroups"}].forEach(c=>{r.features.has(c.feature)&&a.push(`enable ${c.extension};`)});let n=Sp(t,this.backend.device.limits),i=e.getShaderSource(n),s=`${a.join(`
`)}
${n.additionalImplementations}
${i}`,o=r.createShaderModule({code:s,label:e.name});ot("verbose",()=>`[WebGPU] ${e.name} shader code: ${s}`);let l=r.createComputePipeline({compute:{module:o,entryPoint:"main"},layout:"auto",label:e.name});return mr(e.name),{programInfo:e,computePipeline:l,uniformVariablesInfo:n.variablesInfo}}normalizeDispatchGroupSize(e){let t=typeof e=="number"?e:e.x,r=typeof e=="number"?1:e.y||1,a=typeof e=="number"?1:e.z||1,n=this.backend.device.limits.maxComputeWorkgroupsPerDimension;if(t<=n&&r<=n&&a<=n)return[t,r,a];let i=t*r*a,s=Math.ceil(Math.sqrt(i));if(s>n){if(s=Math.ceil(Math.cbrt(i)),s>n)throw new Error("Total dispatch size exceeds WebGPU maximum.");return[s,s,s]}else return[s,s,1]}}}),u0={};Sa(u0,{WebGpuBackend:()=>l0});var zd,Od,Nd,l0,P_=Se(()=>{"use strict";gr(),Qe(),Mr(),yp(),X2(),N_(),D_(),zd=(e,t)=>{if(t.length!==e.length)throw new Error(`inputDependencies length ${t.length} is not equal to inputTensors length ${e.length}.`);let r=[];for(let a=0;a<e.length;++a){let n=e[a].dataType;switch(t[a]){case"none":{r.push("");break}case"type":{r.push(`${n}`);break}case"rank":{let i=e[a].dims.length;r.push(`${n};${i}`);break}case"dims":{let i=e[a].dims.join(",");r.push(`${n};${i}`);break}default:throw new Error(`unsupported input dependency: ${t[a]}`)}}return r.join("|")},Od=(e,t,r)=>{let a=e.name;return e.shaderCache?.hint&&(a+="["+e.shaderCache.hint+"]"),a+=":"+r+`:${zd(t,e.shaderCache?.inputDependencies??new Array(t.length).fill("dims"))}`,a},Nd=class{constructor(e){e&&(this.architecture=e.architecture,this.vendor=e.vendor)}isArchitecture(e){return this.architecture===e}isVendor(e){return this.vendor===e}},l0=class{constructor(){this.currentSessionId=null,this.currentKernelId=null,this.commandEncoder=null,this.computePassEncoder=null,this.maxDispatchNumber=16,this.pendingDispatchNumber=0,this.pendingKernels=[],this.pendingQueries=new Map,this.sessionStatus="default",this.capturedCommandList=new Map,this.capturedPendingKernels=new Map,this.sessionExternalDataMapping=new Map}get currentKernelCustomData(){if(this.currentKernelId===null)throw new Error("currentKernelCustomData(): currentKernelId is null. (should not happen)");let e=this.kernelCustomData.get(this.currentKernelId);return e||(e={},this.kernelCustomData.set(this.currentKernelId,e)),e}async initialize(e,t){this.env=e;let r=[],a={requiredLimits:{maxComputeWorkgroupStorageSize:t.limits.maxComputeWorkgroupStorageSize,maxComputeWorkgroupsPerDimension:t.limits.maxComputeWorkgroupsPerDimension,maxStorageBufferBindingSize:t.limits.maxStorageBufferBindingSize,maxBufferSize:t.limits.maxBufferSize,maxComputeInvocationsPerWorkgroup:t.limits.maxComputeInvocationsPerWorkgroup,maxComputeWorkgroupSizeX:t.limits.maxComputeWorkgroupSizeX,maxComputeWorkgroupSizeY:t.limits.maxComputeWorkgroupSizeY,maxComputeWorkgroupSizeZ:t.limits.maxComputeWorkgroupSizeZ},requiredFeatures:r},n=i=>t.features.has(i)&&r.push(i)&&!0;n("chromium-experimental-timestamp-query-inside-passes")||n("timestamp-query"),n("shader-f16"),n("subgroups"),this.device=await t.requestDevice(a),this.adapterInfo=new Nd(t.info||await t.requestAdapterInfo()),this.gpuDataManager=$p(this),this.programManager=new o0(this),this.kernels=new Map,this.kernelPersistentData=new Map,this.kernelCustomData=new Map,Us(e.logLevel,!!e.debug),this.device.onuncapturederror=i=>{i.error instanceof GPUValidationError&&console.error(`An uncaught WebGPU validation error was raised: ${i.error.message}`)},Object.defineProperty(this.env.webgpu,"device",{value:this.device,writable:!1,enumerable:!0,configurable:!1}),Object.defineProperty(this.env.webgpu,"adapter",{value:t,writable:!1,enumerable:!0,configurable:!1}),this.setQueryType()}dispose(){typeof this.querySet<"u"&&this.querySet.destroy(),this.gpuDataManager.dispose()}getCommandEncoder(){return this.commandEncoder||(this.commandEncoder=this.device.createCommandEncoder()),this.commandEncoder}getComputePassEncoder(){if(!this.computePassEncoder){let e=this.getCommandEncoder(),t={};this.queryType==="at-passes"&&(t.timestampWrites={querySet:this.querySet,beginningOfPassWriteIndex:this.pendingDispatchNumber*2,endOfPassWriteIndex:this.pendingDispatchNumber*2+1}),this.computePassEncoder=e.beginComputePass(t)}return this.computePassEncoder}endComputePass(){this.computePassEncoder&&(this.computePassEncoder.end(),this.computePassEncoder=null)}flush(){if(!this.commandEncoder)return;Sr(),this.endComputePass();let e;this.queryType!=="none"&&(this.commandEncoder.resolveQuerySet(this.querySet,0,this.pendingDispatchNumber*2,this.queryResolveBuffer,0),e=this.device.createBuffer({size:this.pendingDispatchNumber*2*8,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),this.pendingQueries.set(e,this.pendingKernels),this.pendingKernels=[],this.commandEncoder.copyBufferToBuffer(this.queryResolveBuffer,0,e,0,this.pendingDispatchNumber*2*8)),this.device.queue.submit([this.commandEncoder.finish()]),this.gpuDataManager.refreshPendingBuffers(),this.commandEncoder=null,this.pendingDispatchNumber=0,this.queryType!=="none"&&e.mapAsync(GPUMapMode.READ).then(()=>{let t=new BigUint64Array(e.getMappedRange()),r=this.pendingQueries.get(e);for(let a=0;a<t.length/2;a++){let n=r[a],i=n.kernelId,s=this.kernels.get(i),o=s.kernelType,l=s.kernelName,c=n.programName,f=n.inputTensorViews,p=n.outputTensorViews,_=t[a*2],S=t[a*2+1];typeof this.queryTimeBase>"u"&&(this.queryTimeBase=_);let y=Number(_-this.queryTimeBase),I=Number(S-this.queryTimeBase);if(!Number.isSafeInteger(y)||!Number.isSafeInteger(I))throw new RangeError("incorrect timestamp range");if(this.env.webgpu.profiling?.ondata)this.env.webgpu.profiling.ondata({version:1,inputsMetadata:f.map(M=>({dims:M.dims,dataType:Rr(M.dataType)})),outputsMetadata:p.map(M=>({dims:M.dims,dataType:Rr(M.dataType)})),kernelId:i,kernelType:o,kernelName:l,programName:c,startTime:y,endTime:I});else{let M="";f.forEach((h,b)=>{M+=`input[${b}]: [${h.dims}] | ${Rr(h.dataType)}, `});let g="";p.forEach((h,b)=>{g+=`output[${b}]: [${h.dims}] | ${Rr(h.dataType)}, `}),console.log(`[profiling] kernel "${i}|${o}|${l}|${c}" ${M}${g}execution time: ${I-y} ns`)}Pn("GPU",`${c}::${_}::${S}`)}e.unmap(),this.pendingQueries.delete(e)}),mr()}run(e,t,r,a,n,i){Sr(e.name);let s=[];for(let h=0;h<t.length;++h){let b=t[h].data;if(b===0)continue;let w=this.gpuDataManager.get(b);if(!w)throw new Error(`no GPU data for input: ${b}`);s.push(w)}let{outputs:o,dispatchGroup:l,programUniforms:c}=e.getRunData(t),f=r.length===0?o.map((h,b)=>b):r;if(f.length!==o.length)throw new Error(`Output size ${f.length} must be equal to ${o.length}.`);let p=[],_=[];for(let h=0;h<o.length;++h){if(!Number.isInteger(f[h])||f[h]<-3||f[h]>=i)throw new Error(`Invalid output index: ${f[h]}`);if(f[h]===-3)continue;let b=f[h]===-1,w=f[h]===-2,d=b||w?n(o[h].dataType,o[h].dims):a(f[h],o[h].dataType,o[h].dims);if(p.push(d),d.data===0)continue;let $=this.gpuDataManager.get(d.data);if(!$)throw new Error(`no GPU data for output: ${d.data}`);if(b&&this.temporaryData.push($),w){let R=this.kernelPersistentData.get(this.currentKernelId);R||(R=[],this.kernelPersistentData.set(this.currentKernelId,R)),R.push($)}_.push($)}if(s.length!==t.length||_.length!==p.length){if(_.length===0)return mr(e.name),p;throw new Error(`Program ${e.name} has zero-sized tensor(s) in inputs or outputs. This is not supported now.`)}let S;if(c){let h=0,b=[];c.forEach(R=>{let N=typeof R.data=="number"?[R.data]:R.data;if(N.length===0)return;let U=R.type===10?2:4,q,W;R.type===10?(W=N.length>4?16:N.length>2?8:N.length*U,q=N.length>4?16:U*N.length):(W=N.length<=2?N.length*U:16,q=16),h=Math.ceil(h/W)*W,b.push(h);let se=R.type===10?8:4;h+=N.length>4?Math.ceil(N.length/se)*q:N.length*U});let w=16;h=Math.ceil(h/w)*w;let d=new ArrayBuffer(h);c.forEach((R,N)=>{let U=b[N],q=typeof R.data=="number"?[R.data]:R.data;if(R.type===6)new Int32Array(d,U,q.length).set(q);else if(R.type===12)new Uint32Array(d,U,q.length).set(q);else if(R.type===10)new Uint16Array(d,U,q.length).set(q);else if(R.type===1)new Float32Array(d,U,q.length).set(q);else throw new Error(`Unsupported uniform type: ${Rr(R.type)}`)});let $=this.gpuDataManager.create(h,GPUBufferUsage.COPY_DST|GPUBufferUsage.UNIFORM);this.device.queue.writeBuffer($.buffer,0,d,0,h),this.gpuDataManager.release($.id),S={offset:0,size:h,buffer:$.buffer}}let y=this.programManager.normalizeDispatchGroupSize(l),I=y[1]===1&&y[2]===1,M=Od(e,t,I),g=this.programManager.getArtifact(M);if(g||(g=this.programManager.build(e,y),this.programManager.setArtifact(M,g),ot("info",()=>`[artifact] key: ${M}, programName: ${e.name}`)),c&&g.uniformVariablesInfo){if(c.length!==g.uniformVariablesInfo.length)throw new Error(`Uniform variables count mismatch: expect ${g.uniformVariablesInfo.length}, got ${c.length} in program "${g.programInfo.name}".`);for(let h=0;h<c.length;h++){let b=c[h],w=b.type,d=typeof b.data=="number"?1:b.data.length,[$,R]=g.uniformVariablesInfo[h];if(w!==$||d!==R)throw new Error(`Uniform variable ${h} mismatch: expect type ${$} with size ${R}, got type ${w} with size ${d} in program "${g.programInfo.name}".`)}}if(ot("info",()=>`[ProgramManager] run "${e.name}" (key=${M}) with ${y[0]}x${y[1]}x${y[2]}`),this.queryType!=="none"||this.sessionStatus==="capturing"){let h={kernelId:this.currentKernelId,programName:g.programInfo.name,inputTensorViews:t,outputTensorViews:p};this.pendingKernels.push(h),this.sessionStatus==="capturing"&&this.capturedPendingKernels.get(this.currentSessionId).push(h)}return this.programManager.run(g,s,_,y,S),mr(e.name),p}upload(e,t){this.gpuDataManager.upload(e,t)}memcpy(e,t){this.gpuDataManager.memcpy(e,t)}async download(e,t){await this.gpuDataManager.download(e,t)}alloc(e){return this.gpuDataManager.create(e).id}free(e){return this.gpuDataManager.release(e)}createKernel(e,t,r,a){let n=s0.get(e);if(!n)throw new Error(`kernel not implemented: ${e}`);let i={kernelType:e,kernelName:a,kernelEntry:n[0],attributes:[n[1],r]};this.kernels.set(t,i)}releaseKernel(e){let t=this.kernelPersistentData.get(e);if(t){for(let r of t)this.gpuDataManager.release(r.id);this.kernelPersistentData.delete(e)}this.kernelCustomData.delete(e),this.kernels.delete(e)}computeKernel(e,t,r){let a=this.kernels.get(e);if(!a)throw new Error(`kernel not created: ${e}`);let n=a.kernelType,i=a.kernelName,s=a.kernelEntry,o=a.attributes;if(this.currentKernelId!==null)throw new Error(`kernel "[${n}] ${i}" is not allowed to be called recursively`);this.currentKernelId=e,o[0]&&(o[1]=o[0](o[1]),o[0]=void 0),ot("info",()=>`[WebGPU] Start to run kernel "[${n}] ${i}"...`);let l=this.env.debug;this.temporaryData=[];try{return l&&this.device.pushErrorScope("validation"),s(t,o[1]),0}catch(c){return r.push(Promise.resolve(`[WebGPU] Kernel "[${n}] ${i}" failed. ${c}`)),1}finally{l&&r.push(this.device.popErrorScope().then(c=>c?`GPU validation error for kernel "[${n}] ${i}": ${c.message}`:null));for(let c of this.temporaryData)this.gpuDataManager.release(c.id);this.temporaryData=[],this.currentKernelId=null}}registerBuffer(e,t,r,a){let n=this.sessionExternalDataMapping.get(e);n||(n=new Map,this.sessionExternalDataMapping.set(e,n));let i=n.get(t),s=this.gpuDataManager.registerExternalBuffer(r,a,i);return n.set(t,[s,r]),s}unregisterBuffers(e){let t=this.sessionExternalDataMapping.get(e);t&&(t.forEach(r=>this.gpuDataManager.unregisterExternalBuffer(r[0])),this.sessionExternalDataMapping.delete(e))}getBuffer(e){let t=this.gpuDataManager.get(e);if(!t)throw new Error(`no GPU data for buffer: ${e}`);return t.buffer}createDownloader(e,t,r){return async()=>{let a=await vs(this,e,t);return Ws(a.buffer,r)}}writeTimestamp(e){this.queryType==="inside-passes"&&this.computePassEncoder.writeTimestamp(this.querySet,e)}setQueryType(){this.queryType="none",(this.env.webgpu.profiling?.mode==="default"||(typeof this.env.trace>"u"?this.env.wasm.trace:this.env.trace))&&(this.device.features.has("chromium-experimental-timestamp-query-inside-passes")?this.queryType="inside-passes":this.device.features.has("timestamp-query")&&(this.queryType="at-passes"),this.queryType!=="none"&&typeof this.querySet>"u"&&(this.querySet=this.device.createQuerySet({type:"timestamp",count:this.maxDispatchNumber*2}),this.queryResolveBuffer=this.device.createBuffer({size:this.maxDispatchNumber*2*8,usage:GPUBufferUsage.COPY_SRC|GPUBufferUsage.QUERY_RESOLVE})))}captureBegin(){ot("info","captureBegin"),this.capturedCommandList.get(this.currentSessionId)||this.capturedCommandList.set(this.currentSessionId,[]),this.capturedPendingKernels.get(this.currentSessionId)||this.capturedPendingKernels.set(this.currentSessionId,[]),this.flush(),this.sessionStatus="capturing"}captureEnd(){ot("info","captureEnd"),this.flush(),this.sessionStatus="default"}replay(){ot("info","replay"),this.sessionStatus="replaying";let e=this.capturedCommandList.get(this.currentSessionId),t=this.capturedPendingKernels.get(this.currentSessionId),r=e.length;this.pendingKernels=[];for(let a=0;a<r;a++){let n=this.getComputePassEncoder(),i=e[a];this.writeTimestamp(this.pendingDispatchNumber*2),n.setPipeline(i.computePipeline),n.setBindGroup(0,i.bindGroup),n.dispatchWorkgroups(...i.dispatchGroup),this.writeTimestamp(this.pendingDispatchNumber*2+1),this.pendingDispatchNumber++,this.queryType!=="none"&&this.pendingKernels.push(t[a]),(this.pendingDispatchNumber>=this.maxDispatchNumber||this.queryType==="at-passes")&&this.endComputePass(),this.pendingDispatchNumber>=this.maxDispatchNumber&&this.flush()}this.flush(),this.sessionStatus="default"}onCreateSession(){this.gpuDataManager.onCreateSession()}onReleaseSession(e){this.unregisterBuffers(e),this.capturedCommandList.has(e)&&this.capturedCommandList.delete(e),this.capturedPendingKernels.has(e)&&this.capturedPendingKernels.delete(e),this.gpuDataManager.onReleaseSession(e)}onRunStart(e){this.currentSessionId=e,this.setQueryType()}}}),d0={};Sa(d0,{init:()=>p0});var Cn,Dd,p0,V_=Se(()=>{"use strict";Qe(),Mr(),tt(),j2(),Cn=class f0{constructor(t,r,a,n){this.module=t,this.dataType=r,this.data=a,this.dims=n}getFloat32Array(){if(this.dataType!==1)throw new Error("Invalid data type");let t=pe.size(this.dims);return t===0?new Float32Array:new Float32Array(this.module.HEAP8.buffer,this.data,t)}getBigInt64Array(){if(this.dataType!==7)throw new Error("Invalid data type");let t=pe.size(this.dims);return t===0?new BigInt64Array:new BigInt64Array(this.module.HEAP8.buffer,this.data,t)}getInt32Array(){if(this.dataType!==6)throw new Error("Invalid data type");let t=pe.size(this.dims);return t===0?new Int32Array:new Int32Array(this.module.HEAP8.buffer,this.data,t)}getUint16Array(){if(this.dataType!==10&&this.dataType!==4)throw new Error("Invalid data type");let t=pe.size(this.dims);return t===0?new Uint16Array:new Uint16Array(this.module.HEAP8.buffer,this.data,t)}reshape(t){if(pe.size(t)!==pe.size(this.dims))throw new Error("Invalid new shape");return new f0(this.module,this.dataType,this.data,t)}},Dd=class{constructor(e,t,r){this.module=e,this.backend=t,this.customDataOffset=0,this.customDataSize=0,this.adapterInfo=t.adapterInfo;let a=e.PTR_SIZE,n=r/e.PTR_SIZE,i=a===4?"i32":"i64";this.opKernelContext=Number(e.getValue(a*n++,i));let s=Number(e.getValue(a*n++,i));this.outputCount=Number(e.getValue(a*n++,i)),this.customDataOffset=Number(e.getValue(a*n++,"*")),this.customDataSize=Number(e.getValue(a*n++,i));let o=[];for(let l=0;l<s;l++){let c=Number(e.getValue(a*n++,i)),f=Number(e.getValue(a*n++,"*")),p=Number(e.getValue(a*n++,i)),_=[];for(let S=0;S<p;S++)_.push(Number(e.getValue(a*n++,i)));o.push(new Cn(e,c,f,_))}this.inputs=o}get kernelCustomData(){return this.backend.currentKernelCustomData}get customDataBuffer(){return this.module.HEAPU8.subarray(this.customDataOffset,this.customDataOffset+this.customDataSize)}compute(e,t){let r=t?.inputs?.map(s=>typeof s=="number"?this.inputs[s]:s)??this.inputs,a=t?.outputs??[],n=(s,o,l)=>new Cn(this.module,o,this.output(s,l),l),i=(s,o)=>{let l=ra(s,o);if(!l)throw new Error(`Unsupported data type: ${s}`);let c=l>0?this.backend.gpuDataManager.create(l).id:0;return new Cn(this.module,s,c,o)};return this.backend.run(e,r,a,n,i,this.outputCount)}output(e,t){let r=this.module.stackSave();try{let a=this.module.PTR_SIZE,n=a===4?"i32":"i64",i=this.module.stackAlloc((1+t.length)*a);this.module.setValue(i,t.length,n);for(let s=0;s<t.length;s++)this.module.setValue(i+a*(s+1),t[s],n);return this.module._JsepOutput(this.opKernelContext,e,i)}catch(a){throw new Error(`Failed to generate kernel's output[${e}] with dims [${t}]. If you are running with pre-allocated output, please make sure the output type/dims are correct. Error: ${a}`)}finally{this.module.stackRestore(r)}}},p0=async(e,t,r,a)=>{let n=t.jsepInit;if(!n)throw new Error("Failed to initialize JSEP. The WebAssembly module is not built with JSEP support.");if(e==="webgpu"){let i=(P_(),tn(u0)).WebGpuBackend,s=new i;await s.initialize(r,a),n("webgpu",[s,o=>s.alloc(Number(o)),o=>s.free(o),(o,l,c,f=!1)=>{if(f)ot("verbose",()=>`[WebGPU] jsepCopyGpuToGpu: src=${Number(o)}, dst=${Number(l)}, size=${Number(c)}`),s.memcpy(Number(o),Number(l));else{ot("verbose",()=>`[WebGPU] jsepCopyCpuToGpu: dataOffset=${Number(o)}, gpuDataId=${Number(l)}, size=${Number(c)}`);let p=t.HEAPU8.subarray(Number(o>>>0),Number(o>>>0)+Number(c));s.upload(Number(l),p)}},async(o,l,c)=>{ot("verbose",()=>`[WebGPU] jsepCopyGpuToCpu: gpuDataId=${o}, dataOffset=${l}, size=${c}`),await s.download(Number(o),()=>t.HEAPU8.subarray(Number(l)>>>0,Number(l+c)>>>0))},(o,l,c)=>s.createKernel(o,Number(l),c,t.UTF8ToString(t._JsepGetNodeName(Number(l)))),o=>s.releaseKernel(o),(o,l,c,f)=>{ot("verbose",()=>`[WebGPU] jsepRun: sessionHandle=${c}, kernel=${o}, contextDataOffset=${l}`);let p=new Dd(t,s,Number(l));return s.computeKernel(Number(o),p,f)},()=>s.captureBegin(),()=>s.captureEnd(),()=>s.replay()])}else{let i=new vp(r);n("webnn",[i,()=>i.reserveTensorId(),s=>i.releaseTensorId(s),async(s,o,l,c,f)=>i.ensureTensor(s,o,l,c,f),(s,o)=>{i.uploadTensor(s,o)},async(s,o)=>i.downloadTensor(s,o)])}}}),Pd,to,ro,Pr,Vd,hs,Gn,ao,no,_s,io,so,oo,c0=Se(()=>{"use strict";W2(),G2(),Qe(),sa(),Vs(),_p(),Pd=(e,t)=>{vt()._OrtInit(e,t)!==0&&mt("Can't initialize onnxruntime.")},to=async e=>{Pd(e.wasm.numThreads,Ln(e.logLevel))},ro=async(e,t)=>{vt().asyncInit?.();{let r=(V_(),tn(d0)).init;if(t==="webgpu"){if(typeof navigator>"u"||!navigator.gpu)throw new Error("WebGPU is not supported in current environment");let a=e.webgpu.adapter;if(a){if(typeof a.limits!="object"||typeof a.features!="object"||typeof a.requestDevice!="function")throw new Error("Invalid GPU adapter set in `env.webgpu.adapter`. It must be a GPUAdapter object.")}else{let n=e.webgpu.powerPreference;if(n!==void 0&&n!=="low-power"&&n!=="high-performance")throw new Error(`Invalid powerPreference setting: "${n}"`);let i=e.webgpu.forceFallbackAdapter;if(i!==void 0&&typeof i!="boolean")throw new Error(`Invalid forceFallbackAdapter setting: "${i}"`);if(a=await navigator.gpu.requestAdapter({powerPreference:n,forceFallbackAdapter:i}),!a)throw new Error('Failed to get GPU adapter. You may need to enable flag "--enable-unsafe-webgpu" if you are using Chrome.')}await r("webgpu",vt(),e,a)}if(t==="webnn"){if(typeof navigator>"u"||!navigator.ml)throw new Error("WebNN is not supported in current environment");await r("webnn",vt(),e)}}},Pr=new Map,Vd=e=>{let t=vt(),r=t.stackSave();try{let a=t.PTR_SIZE,n=t.stackAlloc(2*a);t._OrtGetInputOutputCount(e,n,n+a)!==0&&mt("Can't get session input/output count.");let i=a===4?"i32":"i64";return[Number(t.getValue(n,i)),Number(t.getValue(n+a,i))]}finally{t.stackRestore(r)}},hs=(e,t)=>{let r=vt(),a=r.stackSave(),n=0;try{let i=r.PTR_SIZE,s=r.stackAlloc(2*i);r._OrtGetInputOutputMetadata(e,t,s,s+i)!==0&&mt("Can't get session input/output metadata.");let o=Number(r.getValue(s,"*"));n=Number(r.getValue(s+i,"*"));let l=r.HEAP32[n/4];if(l===0)return[o,0];let c=r.HEAPU32[n/4+1],f=[];for(let p=0;p<c;p++){let _=Number(r.getValue(n+8+p*i,"*"));f.push(_!==0?r.UTF8ToString(_):Number(r.getValue(n+8+(p+c)*i,"*")))}return[o,l,f]}finally{r.stackRestore(a),n!==0&&r._OrtFree(n)}},Gn=e=>{let t=vt(),r=t._malloc(e.byteLength);if(r===0)throw new Error(`Can't create a session. failed to allocate a buffer of size ${e.byteLength}.`);return t.HEAPU8.set(e,r),[r,e.byteLength]},ao=async(e,t)=>{let r,a,n=vt();Array.isArray(e)?[r,a]=e:e.buffer===n.HEAPU8.buffer?[r,a]=[e.byteOffset,e.byteLength]:[r,a]=Gn(e);let i=0,s=0,o=0,l=[],c=[],f=[];try{if([s,l]=await hp(t),t?.externalData&&n.mountExternalData){let w=[];for(let d of t.externalData){let $=typeof d=="string"?d:d.path;w.push(Hs(typeof d=="string"?d:d.data).then(R=>{n.mountExternalData($,R)}))}await Promise.all(w)}for(let w of t?.executionProviders??[])if((typeof w=="string"?w:w.name)==="webnn"){if(n.shouldTransferToMLTensor=!1,typeof w!="string"){let d=w,$=d?.context,R=d?.gpuDevice,N=d?.deviceType,U=d?.powerPreference;$?n.currentContext=$:R?n.currentContext=await n.webnnCreateMLContext(R):n.currentContext=await n.webnnCreateMLContext({deviceType:N,powerPreference:U})}else n.currentContext=await n.webnnCreateMLContext();break}i=await n._OrtCreateSession(r,a,s),n.webgpuOnCreateSession?.(i),i===0&&mt("Can't create a session."),n.jsepOnCreateSession?.(),n.currentContext&&(n.webnnRegisterMLContext(i,n.currentContext),n.currentContext=void 0,n.shouldTransferToMLTensor=!0);let[p,_]=Vd(i),S=!!t?.enableGraphCapture,y=[],I=[],M=[],g=[],h=[];for(let w=0;w<p;w++){let[d,$,R]=hs(i,w);d===0&&mt("Can't get an input name."),c.push(d);let N=n.UTF8ToString(d);y.push(N),M.push($===0?{name:N,isTensor:!1}:{name:N,isTensor:!0,type:Rr($),shape:R})}for(let w=0;w<_;w++){let[d,$,R]=hs(i,w+p);d===0&&mt("Can't get an output name."),f.push(d);let N=n.UTF8ToString(d);I.push(N),g.push($===0?{name:N,isTensor:!1}:{name:N,isTensor:!0,type:Rr($),shape:R});{if(S&&t?.preferredOutputLocation===void 0){h.push("gpu-buffer");continue}let U=typeof t?.preferredOutputLocation=="string"?t.preferredOutputLocation:t?.preferredOutputLocation?.[N]??"cpu",q=n.webnnIsGraphOutput;if(U==="cpu"&&q&&q(i,N)){h.push("ml-tensor-cpu-output");continue}if(U!=="cpu"&&U!=="cpu-pinned"&&U!=="gpu-buffer"&&U!=="ml-tensor")throw new Error(`Not supported preferred output location: ${U}.`);if(S&&U!=="gpu-buffer")throw new Error(`Not supported preferred output location: ${U}. Only 'gpu-buffer' location is supported when enableGraphCapture is true.`);h.push(U)}}let b=null;return h.some(w=>w==="gpu-buffer"||w==="ml-tensor"||w==="ml-tensor-cpu-output")&&(o=n._OrtCreateBinding(i),o===0&&mt("Can't create IO binding."),b={handle:o,outputPreferredLocations:h,outputPreferredLocationsEncoded:h.map(w=>w==="ml-tensor-cpu-output"?"ml-tensor":w).map(w=>ys(w))}),Pr.set(i,[i,c,f,b,S,!1]),[i,y,I,M,g]}catch(p){throw c.forEach(_=>n._OrtFree(_)),f.forEach(_=>n._OrtFree(_)),o!==0&&n._OrtReleaseBinding(o)!==0&&mt("Can't release IO binding."),i!==0&&n._OrtReleaseSession(i)!==0&&mt("Can't release session."),p}finally{n._free(r),s!==0&&n._OrtReleaseSessionOptions(s)!==0&&mt("Can't release session options."),l.forEach(p=>n._free(p)),n.unmountExternalData?.()}},no=e=>{let t=vt(),r=Pr.get(e);if(!r)throw new Error(`cannot release session. invalid session id: ${e}`);let[a,n,i,s,o]=r;s&&(o&&t._OrtClearBoundOutputs(s.handle)!==0&&mt("Can't clear bound outputs."),t._OrtReleaseBinding(s.handle)!==0&&mt("Can't release IO binding.")),t.jsepOnReleaseSession?.(e),t.webnnOnReleaseSession?.(e),t.webgpuOnReleaseSession?.(e),n.forEach(l=>t._OrtFree(l)),i.forEach(l=>t._OrtFree(l)),t._OrtReleaseSession(a)!==0&&mt("Can't release session."),Pr.delete(e)},_s=async(e,t,r,a,n,i,s=!1)=>{if(!e){t.push(0);return}let o=vt(),l=o.PTR_SIZE,c=e[0],f=e[1],p=e[3],_=p,S,y;if(c==="string"&&(p==="gpu-buffer"||p==="ml-tensor"))throw new Error("String tensor is not supported on GPU.");if(s&&p!=="gpu-buffer")throw new Error(`External buffer must be provided for input/output index ${i} when enableGraphCapture is true.`);if(p==="gpu-buffer"){let g=e[2].gpuBuffer;y=ra(ta(c),f);{let h=o.jsepRegisterBuffer;if(!h)throw new Error('Tensor location "gpu-buffer" is not supported without using WebGPU.');S=h(a,i,g,y)}}else if(p==="ml-tensor"){let g=e[2].mlTensor;y=ra(ta(c),f);let h=o.webnnRegisterMLTensor;if(!h)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');S=h(a,g,ta(c),f)}else{let g=e[2];if(Array.isArray(g)){y=l*g.length,S=o._malloc(y),r.push(S);for(let h=0;h<g.length;h++){if(typeof g[h]!="string")throw new TypeError(`tensor data at index ${h} is not a string`);o.setValue(S+h*l,_r(g[h],r),"*")}}else{let h=o.webnnIsGraphInput,b=o.webnnIsGraphOutput;if(c!=="string"&&h&&b){let w=o.UTF8ToString(n);if(h(a,w)||b(a,w)){let d=ta(c);y=ra(d,f),_="ml-tensor";let $=o.webnnCreateTemporaryTensor,R=o.webnnUploadTensor;if(!$||!R)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');let N=await $(a,d,f);R(N,new Uint8Array(g.buffer,g.byteOffset,g.byteLength)),S=N}else y=g.byteLength,S=o._malloc(y),r.push(S),o.HEAPU8.set(new Uint8Array(g.buffer,g.byteOffset,y),S)}else y=g.byteLength,S=o._malloc(y),r.push(S),o.HEAPU8.set(new Uint8Array(g.buffer,g.byteOffset,y),S)}}let I=o.stackSave(),M=o.stackAlloc(4*f.length);try{f.forEach((h,b)=>o.setValue(M+b*l,h,l===4?"i32":"i64"));let g=o._OrtCreateTensor(ta(c),S,y,M,f.length,ys(_));g===0&&mt(`Can't create tensor for input/output. session=${a}, index=${i}.`),t.push(g)}finally{o.stackRestore(I)}},io=async(e,t,r,a,n,i)=>{let s=vt(),o=s.PTR_SIZE,l=Pr.get(e);if(!l)throw new Error(`cannot run inference. invalid session id: ${e}`);let c=l[0],f=l[1],p=l[2],_=l[3],S=l[4],y=l[5],I=t.length,M=a.length,g=0,h=[],b=[],w=[],d=[],$=s.stackSave(),R=s.stackAlloc(I*o),N=s.stackAlloc(I*o),U=s.stackAlloc(M*o),q=s.stackAlloc(M*o);try{[g,h]=cp(i);for(let v=0;v<I;v++)await _s(r[v],b,d,e,f[t[v]],t[v],S);for(let v=0;v<M;v++)await _s(n[v],w,d,e,p[a[v]],I+a[v],S);for(let v=0;v<I;v++)s.setValue(R+v*o,b[v],"*"),s.setValue(N+v*o,f[t[v]],"*");for(let v=0;v<M;v++)s.setValue(U+v*o,w[v],"*"),s.setValue(q+v*o,p[a[v]],"*");if(_&&!y){let{handle:v,outputPreferredLocations:L,outputPreferredLocationsEncoded:G}=_;if(f.length!==I)throw new Error(`input count from feeds (${I}) is expected to be always equal to model's input count (${f.length}).`);for(let X=0;X<I;X++){let K=t[X];await s._OrtBindInput(v,f[K],b[X])!==0&&mt(`Can't bind input[${X}] for session=${e}.`)}for(let X=0;X<M;X++){let K=a[X];n[X]?.[3]?s._OrtBindOutput(v,p[K],w[X],0)!==0&&mt(`Can't bind pre-allocated output[${X}] for session=${e}.`):s._OrtBindOutput(v,p[K],0,G[K])!==0&&mt(`Can't bind output[${X}] to ${L[X]} for session=${e}.`)}Pr.set(e,[c,f,p,_,S,!0])}s.jsepOnRunStart?.(c),s.webnnOnRunStart?.(c);let W;_?W=await s._OrtRunWithBinding(c,_.handle,M,U,g):W=await s._OrtRun(c,N,R,I,q,M,U,g),W!==0&&mt("failed to call OrtRun().");let se=[],V=[];for(let v=0;v<M;v++){let L=Number(s.getValue(U+v*o,"*"));if(L===w[v]){se.push(n[v]);continue}let G=s.stackSave(),X=s.stackAlloc(4*o),K=!1,J,F=0;try{s._OrtGetTensorData(L,X,X+o,X+2*o,X+3*o)!==0&&mt(`Can't access output tensor data on index ${v}.`);let E=o===4?"i32":"i64",x=Number(s.getValue(X,E));F=s.getValue(X+o,"*");let T=s.getValue(X+o*2,"*"),k=Number(s.getValue(X+o*3,E)),z=[];for(let Z=0;Z<k;Z++)z.push(Number(s.getValue(T+Z*o,E)));s._OrtFree(T)!==0&&mt("Can't free memory for tensor dims.");let te=z.reduce((Z,ee)=>Z*ee,1);J=Rr(x);let le=_?.outputPreferredLocations[a[v]];if(J==="string"){if(le==="gpu-buffer"||le==="ml-tensor")throw new Error("String tensor is not supported on GPU.");let Z=[];for(let ee=0;ee<te;ee++){let _e=s.getValue(F+ee*o,"*"),ye=s.getValue(F+(ee+1)*o,"*"),Ie=ee===te-1?void 0:ye-_e;Z.push(s.UTF8ToString(_e,Ie))}se.push([J,z,Z,"cpu"])}else if(le==="gpu-buffer"&&te>0){let Z=s.jsepGetBuffer;if(!Z)throw new Error('preferredLocation "gpu-buffer" is not supported without using WebGPU.');let ee=Z(F),_e=ra(x,te);if(_e===void 0||!Ls(J))throw new Error(`Unsupported data type: ${J}`);K=!0,se.push([J,z,{gpuBuffer:ee,download:s.jsepCreateDownloader(ee,_e,J),dispose:()=>{s._OrtReleaseTensor(L)!==0&&mt("Can't release tensor.")}},"gpu-buffer"])}else if(le==="ml-tensor"&&te>0){let Z=s.webnnEnsureTensor,ee=s.webnnIsGraphInputOutputTypeSupported;if(!Z||!ee)throw new Error('preferredLocation "ml-tensor" is not supported without using WebNN.');if(ra(x,te)===void 0||!qs(J))throw new Error(`Unsupported data type: ${J}`);if(!ee(e,J,!1))throw new Error(`preferredLocation "ml-tensor" for ${J} output is not supported by current WebNN Context.`);let _e=await Z(e,F,x,z,!1);K=!0,se.push([J,z,{mlTensor:_e,download:s.webnnCreateMLTensorDownloader(F,J),dispose:()=>{s.webnnReleaseTensorId(F),s._OrtReleaseTensor(L)}},"ml-tensor"])}else if(le==="ml-tensor-cpu-output"&&te>0){let Z=s.webnnCreateMLTensorDownloader(F,J)(),ee=se.length;K=!0,V.push((async()=>{let _e=[ee,await Z];return s.webnnReleaseTensorId(F),s._OrtReleaseTensor(L),_e})()),se.push([J,z,[],"cpu"])}else{let Z=jn(J),ee=new Z(te);new Uint8Array(ee.buffer,ee.byteOffset,ee.byteLength).set(s.HEAPU8.subarray(F,F+ee.byteLength)),se.push([J,z,ee,"cpu"])}}finally{s.stackRestore(G),J==="string"&&F&&s._free(F),K||s._OrtReleaseTensor(L)}}_&&!S&&(s._OrtClearBoundOutputs(_.handle)!==0&&mt("Can't clear bound outputs."),Pr.set(e,[c,f,p,_,S,!1]));for(let[v,L]of await Promise.all(V))se[v][2]=L;return se}finally{s.webnnOnRunEnd?.(c),s.stackRestore($),b.forEach(W=>s._OrtReleaseTensor(W)),w.forEach(W=>s._OrtReleaseTensor(W)),d.forEach(W=>s._free(W)),g!==0&&s._OrtReleaseRunOptions(g),h.forEach(W=>s._free(W))}},so=e=>{let t=vt(),r=Pr.get(e);if(!r)throw new Error("invalid session id");let a=r[0],n=t._OrtEndProfiling(a);n===0&&mt("Can't get an profile file name."),t._OrtFree(n)},oo=e=>{let t=[];for(let r of e){let a=r[2];!Array.isArray(a)&&"buffer"in a&&t.push(a.buffer)}return t}}),Vr,nr,ya,Xa,Ka,zn,ms,On,Qr,Jr,Ld,h0,_0,m0,g0,b0,y0,w0,v0=Se(()=>{"use strict";gr(),c0(),sa(),Ds(),Vr=()=>!!yt.wasm.proxy&&typeof document<"u",ya=!1,Xa=!1,Ka=!1,On=new Map,Qr=(e,t)=>{let r=On.get(e);r?r.push(t):On.set(e,[t])},Jr=()=>{if(ya||!Xa||Ka||!nr)throw new Error("worker not ready")},Ld=e=>{switch(e.data.type){case"init-wasm":ya=!1,e.data.err?(Ka=!0,ms[1](e.data.err)):(Xa=!0,ms[0]()),zn&&(URL.revokeObjectURL(zn),zn=void 0);break;case"init-ep":case"copy-from":case"create":case"release":case"run":case"end-profiling":{let t=On.get(e.data.type);e.data.err?t.shift()[1](e.data.err):t.shift()[0](e.data.out);break}default:}},h0=async()=>{if(!Xa){if(ya)throw new Error("multiple calls to 'initWasm()' detected.");if(Ka)throw new Error("previous call to 'initWasm()' failed.");if(ya=!0,Vr())return new Promise((e,t)=>{nr?.terminate(),pp().then(([r,a])=>{try{nr=a,nr.onerror=i=>t(i),nr.onmessage=Ld,ms=[e,t];let n={type:"init-wasm",in:yt};!n.in.wasm.wasmPaths&&(r||bs)&&(n.in.wasm.wasmPaths={wasm:new URL("ort-wasm-simd-threaded.jsep.wasm",import.meta.url).href}),nr.postMessage(n),zn=r}catch(n){t(n)}},t)});try{await Ps(yt.wasm),await to(yt),Xa=!0}catch(e){throw Ka=!0,e}finally{ya=!1}}},_0=async e=>{if(Vr())return Jr(),new Promise((t,r)=>{Qr("init-ep",[t,r]);let a={type:"init-ep",in:{epName:e,env:yt}};nr.postMessage(a)});await ro(yt,e)},m0=async e=>Vr()?(Jr(),new Promise((t,r)=>{Qr("copy-from",[t,r]);let a={type:"copy-from",in:{buffer:e}};nr.postMessage(a,[e.buffer])})):Gn(e),g0=async(e,t)=>{if(Vr()){if(t?.preferredOutputLocation)throw new Error('session option "preferredOutputLocation" is not supported for proxy.');return Jr(),new Promise((r,a)=>{Qr("create",[r,a]);let n={type:"create",in:{model:e,options:{...t}}},i=[];e instanceof Uint8Array&&i.push(e.buffer),nr.postMessage(n,i)})}else return ao(e,t)},b0=async e=>{if(Vr())return Jr(),new Promise((t,r)=>{Qr("release",[t,r]);let a={type:"release",in:e};nr.postMessage(a)});no(e)},y0=async(e,t,r,a,n,i)=>{if(Vr()){if(r.some(s=>s[3]!=="cpu"))throw new Error("input tensor on GPU is not supported for proxy.");if(n.some(s=>s))throw new Error("pre-allocated output tensor is not supported for proxy.");return Jr(),new Promise((s,o)=>{Qr("run",[s,o]);let l=r,c={type:"run",in:{sessionId:e,inputIndices:t,inputs:l,outputIndices:a,options:i}};nr.postMessage(c,oo(l))})}else return io(e,t,r,a,n,i)},w0=async e=>{if(Vr())return Jr(),new Promise((t,r)=>{Qr("end-profiling",[t,r]);let a={type:"end-profiling",in:e};nr.postMessage(a)});so(e)}}),gs,qd,$0,L_=Se(()=>{"use strict";gr(),v0(),Qe(),Ns(),_p(),gs=(e,t)=>{switch(e.location){case"cpu":return[e.type,e.dims,e.data,"cpu"];case"gpu-buffer":return[e.type,e.dims,{gpuBuffer:e.gpuBuffer},"gpu-buffer"];case"ml-tensor":return[e.type,e.dims,{mlTensor:e.mlTensor},"ml-tensor"];default:throw new Error(`invalid data location: ${e.location} for ${t()}`)}},qd=e=>{switch(e[3]){case"cpu":return new sr(e[0],e[2],e[1]);case"gpu-buffer":{let t=e[0];if(!Ls(t))throw new Error(`not supported data type: ${t} for deserializing GPU tensor`);let{gpuBuffer:r,download:a,dispose:n}=e[2];return sr.fromGpuBuffer(r,{dataType:t,dims:e[1],download:a,dispose:n})}case"ml-tensor":{let t=e[0];if(!qs(t))throw new Error(`not supported data type: ${t} for deserializing MLTensor tensor`);let{mlTensor:r,download:a,dispose:n}=e[2];return sr.fromMLTensor(r,{dataType:t,dims:e[1],download:a,dispose:n})}default:throw new Error(`invalid data location: ${e[3]}`)}},$0=class{async fetchModelAndCopyToWasmMemory(e){return m0(await Hs(e))}async loadModel(e,t){Sr();let r;typeof e=="string"?r=await this.fetchModelAndCopyToWasmMemory(e):r=e,[this.sessionId,this.inputNames,this.outputNames,this.inputMetadata,this.outputMetadata]=await g0(r,t),mr()}async dispose(){return b0(this.sessionId)}async run(e,t,r){Sr();let a=[],n=[];Object.entries(e).forEach(p=>{let _=p[0],S=p[1],y=this.inputNames.indexOf(_);if(y===-1)throw new Error(`invalid input '${_}'`);a.push(S),n.push(y)});let i=[],s=[];Object.entries(t).forEach(p=>{let _=p[0],S=p[1],y=this.outputNames.indexOf(_);if(y===-1)throw new Error(`invalid output '${_}'`);i.push(S),s.push(y)});let o=a.map((p,_)=>gs(p,()=>`input "${this.inputNames[n[_]]}"`)),l=i.map((p,_)=>p?gs(p,()=>`output "${this.outputNames[s[_]]}"`):null),c=await y0(this.sessionId,n,o,s,l,r),f={};for(let p=0;p<c.length;p++)f[this.outputNames[s[p]]]=i[p]??qd(c[p]);return mr(),f}startProfiling(){}endProfiling(){w0(this.sessionId)}}}),x0={};Sa(x0,{OnnxruntimeWebAssemblyBackend:()=>Cs,initializeFlags:()=>Ms,wasmBackend:()=>S0});var Ms,Cs,S0,q_=Se(()=>{"use strict";gr(),v0(),L_(),Ms=()=>{(typeof yt.wasm.initTimeout!="number"||yt.wasm.initTimeout<0)&&(yt.wasm.initTimeout=0);let e=yt.wasm.simd;if(typeof e!="boolean"&&e!==void 0&&e!=="fixed"&&e!=="relaxed"&&(console.warn(`Property "env.wasm.simd" is set to unknown value "${e}". Reset it to \`false\` and ignore SIMD feature checking.`),yt.wasm.simd=!1),typeof yt.wasm.proxy!="boolean"&&(yt.wasm.proxy=!1),typeof yt.wasm.trace!="boolean"&&(yt.wasm.trace=!1),typeof yt.wasm.numThreads!="number"||!Number.isInteger(yt.wasm.numThreads)||yt.wasm.numThreads<=0)if(typeof self<"u"&&!self.crossOriginIsolated)yt.wasm.numThreads=1;else{let t=typeof navigator>"u"?T2("node:os").cpus().length:navigator.hardwareConcurrency;yt.wasm.numThreads=Math.min(4,Math.ceil((t||1)/2))}},Cs=class{async init(e){Ms(),await h0(),await _0(e)}async createInferenceSessionHandler(e,t){let r=new $0;return await r.loadModel(e,t),r}},S0=new Cs});gr();gr();gr();var H_="1.22.0";{let e=(q_(),tn(x0)).wasmBackend;wa("webgpu",e,5),wa("webnn",e,5),wa("cpu",e,10),wa("wasm",e,10)}Object.defineProperty(yt.versions,"web",{value:H_,enumerable:!0});var k0={SAMPLE_RATE:44100,FFT_SIZE:4096,HOP_SIZE:1024,TRAINING_SAMPLES:343980,MODEL_SPEC_BINS:2048,MODEL_SPEC_FRAMES:336,SEGMENT_OVERLAP:.25,TRACKS:["drums","bass","other","vocals"],DEFAULT_MODEL_URL:"https://huggingface.co/timcsy/demucs-web-onnx/resolve/main/htdemucs_embedded.onnx"};var Q0={};function W_(e){return new Int8Array(e)}function J0(e){return new Int16Array(e)}function eh(e){return new Int32Array(e)}function th(e){return new Float32Array(e)}function G_(e){return new Float64Array(e)}function rh(e){if(e.length==1)return th(e[0]);var t=e[0];e=e.slice(1);for(var r=[],a=0;a<t;a++)r.push(rh(e));return r}function ah(e){if(e.length==1)return eh(e[0]);var t=e[0];e=e.slice(1);for(var r=[],a=0;a<t;a++)r.push(ah(e));return r}function nh(e){if(e.length==1)return J0(e[0]);var t=e[0];e=e.slice(1);for(var r=[],a=0;a<t;a++)r.push(nh(e));return r}function ih(e){if(e.length==1)return new Array(e[0]);var t=e[0];e=e.slice(1);for(var r=[],a=0;a<t;a++)r.push(ih(e));return r}var sh={};sh.fill=function(e,t,r,a){if(arguments.length==2)for(var n=0;n<e.length;n++)e[n]=arguments[1];else for(var n=t;n<r;n++)e[n]=a};var on={};on.arraycopy=function(e,t,r,a,n){for(var i=t+n;t<i;)r[a++]=e[t++]};on.out={};on.out.println=function(e){console.log(e)};on.out.printf=function(){console.log.apply(console,arguments)};var Jn={};Jn.SQRT2=1.4142135623730951;Jn.FAST_LOG10=function(e){return Math.log10(e)};Jn.FAST_LOG10_X=function(e,t){return Math.log10(e)*t};function zr(e){this.ordinal=e}zr.short_block_allowed=new zr(0);zr.short_block_coupled=new zr(1);zr.short_block_dispensed=new zr(2);zr.short_block_forced=new zr(3);var oh={};oh.MAX_VALUE=34028235e31;function ar(e){this.ordinal=e}ar.vbr_off=new ar(0);ar.vbr_mt=new ar(1);ar.vbr_rh=new ar(2);ar.vbr_abr=new ar(3);ar.vbr_mtrh=new ar(4);ar.vbr_default=ar.vbr_mtrh;var F_=function(e){},Et={System:on,VbrMode:ar,Float:oh,ShortBlock:zr,Util:Jn,Arrays:sh,new_array_n:ih,new_byte:W_,new_double:G_,new_float:th,new_float_n:rh,new_int:eh,new_int_n:ah,new_short:J0,new_short_n:nh,assert:F_},uo,T0;function j_(){if(T0)return uo;T0=1;var e=Et,t=e.System,r=e.Util,a=e.Arrays,n=e.new_float,i=Gt();function s(){var o=[-.1482523854003001,32.308141959636465,296.40344946382766,883.1344870032432,11113.947376231741,1057.2713659324597,305.7402417275812,30.825928907280012,3.8533188138216365,59.42900443849514,709.5899960123345,5281.91112291017,-5829.66483675846,-817.6293103748613,-76.91656988279972,-4.594269939176596,.9063471690191471,.1960342806591213,-.15466694054279598,34.324387823855965,301.8067566458425,817.599602898885,11573.795901679885,1181.2520595540152,321.59731579894424,31.232021761053772,3.7107095756221318,53.650946155329365,684.167428119626,5224.56624370173,-6366.391851890084,-908.9766368219582,-89.83068876699639,-5.411397422890401,.8206787908286602,.3901806440322567,-.16070888947830023,36.147034243915876,304.11815768187864,732.7429163887613,11989.60988270091,1300.012278487897,335.28490093152146,31.48816102859945,3.373875931311736,47.232241542899175,652.7371796173471,5132.414255594984,-6909.087078780055,-1001.9990371107289,-103.62185754286375,-6.104916304710272,.7416505462720353,.5805693545089249,-.16636367662261495,37.751650073343995,303.01103387567713,627.9747488785183,12358.763425278165,1412.2779918482834,346.7496836825721,31.598286663170416,3.1598635433980946,40.57878626349686,616.1671130880391,5007.833007176154,-7454.040671756168,-1095.7960341867115,-118.24411666465777,-6.818469345853504,.6681786379192989,.7653668647301797,-.1716176790982088,39.11551877123304,298.3413246578966,503.5259106886539,12679.589408408976,1516.5821921214542,355.9850766329023,31.395241710249053,2.9164211881972335,33.79716964664243,574.8943997801362,4853.234992253242,-7997.57021486075,-1189.7624067269965,-133.6444792601766,-7.7202770609839915,.5993769336819237,.9427934736519954,-.17645823955292173,40.21879108166477,289.9982036694474,359.3226160751053,12950.259102786438,1612.1013903507662,362.85067106591504,31.045922092242872,2.822222032597987,26.988862316190684,529.8996541764288,4671.371946949588,-8535.899136645805,-1282.5898586244496,-149.58553632943463,-8.643494270763135,.5345111359507916,1.111140466039205,-.36174739330527045,41.04429910497807,277.5463268268618,195.6386023135583,13169.43812144731,1697.6433561479398,367.40983966190305,30.557037410382826,2.531473372857427,20.070154905927314,481.50208566532336,4464.970341588308,-9065.36882077239,-1373.62841526722,-166.1660487028118,-9.58289321133207,.4729647758913199,1.268786568327291,-.36970682634889585,41.393213350082036,261.2935935556502,12.935476055240873,13336.131683328815,1772.508612059496,369.76534388639965,29.751323653701338,2.4023193045459172,13.304795348228817,430.5615775526625,4237.0568611071185,-9581.931701634761,-1461.6913552409758,-183.12733958476446,-10.718010163869403,.41421356237309503,1.414213562373095,-.37677560326535325,41.619486213528496,241.05423794991074,-187.94665032361226,13450.063605744153,1836.153896465782,369.4908799925761,29.001847876923147,2.0714759319987186,6.779591200894186,377.7767837205709,3990.386575512536,-10081.709459700915,-1545.947424837898,-200.3762958015653,-11.864482073055006,.3578057213145241,1.546020906725474,-.3829366947518991,41.1516456456653,216.47684307105183,-406.1569483347166,13511.136535077321,1887.8076599260432,367.3025214564151,28.136213436723654,1.913880671464418,.3829366947518991,323.85365704338597,3728.1472257487526,-10561.233882199509,-1625.2025997821418,-217.62525175416,-13.015432208941645,.3033466836073424,1.66293922460509,-.5822628872992417,40.35639251440489,188.20071124269245,-640.2706748618148,13519.21490106562,1927.6022433578062,362.8197642637487,26.968821921868447,1.7463817695935329,-5.62650678237171,269.3016715297017,3453.386536448852,-11016.145278780888,-1698.6569643425091,-234.7658734267683,-14.16351421663124,.2504869601913055,1.76384252869671,-.5887180101749253,39.23429103868072,155.76096234403798,-889.2492977967378,13475.470561874661,1955.0535223723712,356.4450994756727,25.894952980042156,1.5695032905781554,-11.181939564328772,214.80884394039484,3169.1640829158237,-11443.321309975563,-1765.1588461316153,-251.68908574481912,-15.49755935939164,.198912367379658,1.847759065022573,-.7912582233652842,37.39369355329111,119.699486012458,-1151.0956593239027,13380.446257078214,1970.3952110853447,348.01959814116185,24.731487364283044,1.3850130831637748,-16.421408865300393,161.05030052864092,2878.3322807850063,-11838.991423510031,-1823.985884688674,-268.2854986386903,-16.81724543849939,.1483359875383474,1.913880671464418,-.7960642926861912,35.2322109610459,80.01928065061526,-1424.0212633405113,13235.794061869668,1973.804052543835,337.9908651258184,23.289159354463873,1.3934255946442087,-21.099669467133474,108.48348407242611,2583.700758091299,-12199.726194855148,-1874.2780658979746,-284.2467154529415,-18.11369784385905,.09849140335716425,1.961570560806461,-.998795456205172,32.56307803611191,36.958364584370486,-1706.075448829146,13043.287458812016,1965.3831106103316,326.43182772364605,22.175018750622293,1.198638339011324,-25.371248002043963,57.53505923036915,2288.41886619975,-12522.674544337233,-1914.8400385312243,-299.26241273417224,-19.37805630698734,.04912684976946725,1.990369453344394,.035780907*r.SQRT2*.5/2384e-9,.017876148*r.SQRT2*.5/2384e-9,.003134727*r.SQRT2*.5/2384e-9,.002457142*r.SQRT2*.5/2384e-9,971317e-9*r.SQRT2*.5/2384e-9,218868e-9*r.SQRT2*.5/2384e-9,101566e-9*r.SQRT2*.5/2384e-9,13828e-9*r.SQRT2*.5/2384e-9,12804.797818791945,1945.5515939597317,313.4244966442953,20.801593959731544,1995.1556208053692,9.000838926174497,-29.20218120805369],l=12,c=36,f=[[2382191739347913e-28,6423305872147834e-28,9400849094049688e-28,1122435026096556e-27,1183840321267481e-27,1122435026096556e-27,940084909404969e-27,6423305872147839e-28,2382191739347918e-28,5456116108943412e-27,4878985199565852e-27,4240448995017367e-27,3559909094758252e-27,2858043359288075e-27,2156177623817898e-27,1475637723558783e-27,8371015190102974e-28,2599706096327376e-28,-5456116108943412e-27,-4878985199565852e-27,-4240448995017367e-27,-3559909094758252e-27,-2858043359288076e-27,-2156177623817898e-27,-1475637723558783e-27,-8371015190102975e-28,-2599706096327376e-28,-2382191739347923e-28,-6423305872147843e-28,-9400849094049696e-28,-1122435026096556e-27,-1183840321267481e-27,-1122435026096556e-27,-9400849094049694e-28,-642330587214784e-27,-2382191739347918e-28],[2382191739347913e-28,6423305872147834e-28,9400849094049688e-28,1122435026096556e-27,1183840321267481e-27,1122435026096556e-27,9400849094049688e-28,6423305872147841e-28,2382191739347918e-28,5456116108943413e-27,4878985199565852e-27,4240448995017367e-27,3559909094758253e-27,2858043359288075e-27,2156177623817898e-27,1475637723558782e-27,8371015190102975e-28,2599706096327376e-28,-5461314069809755e-27,-4921085770524055e-27,-4343405037091838e-27,-3732668368707687e-27,-3093523840190885e-27,-2430835727329465e-27,-1734679010007751e-27,-974825365660928e-27,-2797435120168326e-28,0,0,0,0,0,0,-2283748241799531e-28,-4037858874020686e-28,-2146547464825323e-28],[.1316524975873958,.414213562373095,.7673269879789602,1.091308501069271,1.303225372841206,1.56968557711749,1.920982126971166,2.414213562373094,3.171594802363212,4.510708503662055,7.595754112725146,22.90376554843115,.984807753012208,.6427876096865394,.3420201433256688,.9396926207859084,-.1736481776669303,-.7660444431189779,.8660254037844387,.5,-.5144957554275265,-.4717319685649723,-.3133774542039019,-.1819131996109812,-.09457419252642064,-.04096558288530405,-.01419856857247115,-.003699974673760037,.8574929257125442,.8817419973177052,.9496286491027329,.9833145924917901,.9955178160675857,.9991605581781475,.999899195244447,.9999931550702802],[0,0,0,0,0,0,2283748241799531e-28,4037858874020686e-28,2146547464825323e-28,5461314069809755e-27,4921085770524055e-27,4343405037091838e-27,3732668368707687e-27,3093523840190885e-27,2430835727329466e-27,1734679010007751e-27,974825365660928e-27,2797435120168326e-28,-5456116108943413e-27,-4878985199565852e-27,-4240448995017367e-27,-3559909094758253e-27,-2858043359288075e-27,-2156177623817898e-27,-1475637723558782e-27,-8371015190102975e-28,-2599706096327376e-28,-2382191739347913e-28,-6423305872147834e-28,-9400849094049688e-28,-1122435026096556e-27,-1183840321267481e-27,-1122435026096556e-27,-9400849094049688e-28,-6423305872147841e-28,-2382191739347918e-28]],p=f[i.SHORT_TYPE],_=f[i.SHORT_TYPE],S=f[i.SHORT_TYPE],y=f[i.SHORT_TYPE],I=[0,1,16,17,8,9,24,25,4,5,20,21,12,13,28,29,2,3,18,19,10,11,26,27,6,7,22,23,14,15,30,31];function M(b,w,d){for(var $=10,R=w+238-14-286,N=-15;N<0;N++){var U,q,W;U=o[$+-10],q=b[R+-224]*U,W=b[w+224]*U,U=o[$+-9],q+=b[R+-160]*U,W+=b[w+160]*U,U=o[$+-8],q+=b[R+-96]*U,W+=b[w+96]*U,U=o[$+-7],q+=b[R+-32]*U,W+=b[w+32]*U,U=o[$+-6],q+=b[R+32]*U,W+=b[w+-32]*U,U=o[$+-5],q+=b[R+96]*U,W+=b[w+-96]*U,U=o[$+-4],q+=b[R+160]*U,W+=b[w+-160]*U,U=o[$+-3],q+=b[R+224]*U,W+=b[w+-224]*U,U=o[$+-2],q+=b[w+-256]*U,W-=b[R+256]*U,U=o[$+-1],q+=b[w+-192]*U,W-=b[R+192]*U,U=o[$+0],q+=b[w+-128]*U,W-=b[R+128]*U,U=o[$+1],q+=b[w+-64]*U,W-=b[R+64]*U,U=o[$+2],q+=b[w+0]*U,W-=b[R+0]*U,U=o[$+3],q+=b[w+64]*U,W-=b[R+-64]*U,U=o[$+4],q+=b[w+128]*U,W-=b[R+-128]*U,U=o[$+5],q+=b[w+192]*U,W-=b[R+-192]*U,q*=o[$+6],U=W-q,d[30+N*2]=W+q,d[31+N*2]=o[$+7]*U,$+=18,w--,R++}{var q,W,se,V;W=b[w+-16]*o[$+-10],q=b[w+-32]*o[$+-2],W+=(b[w+-48]-b[w+16])*o[$+-9],q+=b[w+-96]*o[$+-1],W+=(b[w+-80]+b[w+48])*o[$+-8],q+=b[w+-160]*o[$+0],W+=(b[w+-112]-b[w+80])*o[$+-7],q+=b[w+-224]*o[$+1],W+=(b[w+-144]+b[w+112])*o[$+-6],q-=b[w+32]*o[$+2],W+=(b[w+-176]-b[w+144])*o[$+-5],q-=b[w+96]*o[$+3],W+=(b[w+-208]+b[w+176])*o[$+-4],q-=b[w+160]*o[$+4],W+=(b[w+-240]-b[w+208])*o[$+-3],q-=b[w+224],se=q-W,V=q+W,W=d[14],q=d[15]-W,d[31]=V+W,d[30]=se+q,d[15]=se-q,d[14]=V-W}{var v;v=d[28]-d[0],d[0]+=d[28],d[28]=v*o[$+-36+7],v=d[29]-d[1],d[1]+=d[29],d[29]=v*o[$+-36+7],v=d[26]-d[2],d[2]+=d[26],d[26]=v*o[$+-72+7],v=d[27]-d[3],d[3]+=d[27],d[27]=v*o[$+-72+7],v=d[24]-d[4],d[4]+=d[24],d[24]=v*o[$+-108+7],v=d[25]-d[5],d[5]+=d[25],d[25]=v*o[$+-108+7],v=d[22]-d[6],d[6]+=d[22],d[22]=v*r.SQRT2,v=d[23]-d[7],d[7]+=d[23],d[23]=v*r.SQRT2-d[7],d[7]-=d[6],d[22]-=d[7],d[23]-=d[22],v=d[6],d[6]=d[31]-v,d[31]=d[31]+v,v=d[7],d[7]=d[30]-v,d[30]=d[30]+v,v=d[22],d[22]=d[15]-v,d[15]=d[15]+v,v=d[23],d[23]=d[14]-v,d[14]=d[14]+v,v=d[20]-d[8],d[8]+=d[20],d[20]=v*o[$+-180+7],v=d[21]-d[9],d[9]+=d[21],d[21]=v*o[$+-180+7],v=d[18]-d[10],d[10]+=d[18],d[18]=v*o[$+-216+7],v=d[19]-d[11],d[11]+=d[19],d[19]=v*o[$+-216+7],v=d[16]-d[12],d[12]+=d[16],d[16]=v*o[$+-252+7],v=d[17]-d[13],d[13]+=d[17],d[17]=v*o[$+-252+7],v=-d[20]+d[24],d[20]+=d[24],d[24]=v*o[$+-216+7],v=-d[21]+d[25],d[21]+=d[25],d[25]=v*o[$+-216+7],v=d[4]-d[8],d[4]+=d[8],d[8]=v*o[$+-216+7],v=d[5]-d[9],d[5]+=d[9],d[9]=v*o[$+-216+7],v=d[0]-d[12],d[0]+=d[12],d[12]=v*o[$+-72+7],v=d[1]-d[13],d[1]+=d[13],d[13]=v*o[$+-72+7],v=d[16]-d[28],d[16]+=d[28],d[28]=v*o[$+-72+7],v=-d[17]+d[29],d[17]+=d[29],d[29]=v*o[$+-72+7],v=r.SQRT2*(d[2]-d[10]),d[2]+=d[10],d[10]=v,v=r.SQRT2*(d[3]-d[11]),d[3]+=d[11],d[11]=v,v=r.SQRT2*(-d[18]+d[26]),d[18]+=d[26],d[26]=v-d[18],v=r.SQRT2*(-d[19]+d[27]),d[19]+=d[27],d[27]=v-d[19],v=d[2],d[19]-=d[3],d[3]-=v,d[2]=d[31]-v,d[31]+=v,v=d[3],d[11]-=d[19],d[18]-=v,d[3]=d[30]-v,d[30]+=v,v=d[18],d[27]-=d[11],d[19]-=v,d[18]=d[15]-v,d[15]+=v,v=d[19],d[10]-=v,d[19]=d[14]-v,d[14]+=v,v=d[10],d[11]-=v,d[10]=d[23]-v,d[23]+=v,v=d[11],d[26]-=v,d[11]=d[22]-v,d[22]+=v,v=d[26],d[27]-=v,d[26]=d[7]-v,d[7]+=v,v=d[27],d[27]=d[6]-v,d[6]+=v,v=r.SQRT2*(d[0]-d[4]),d[0]+=d[4],d[4]=v,v=r.SQRT2*(d[1]-d[5]),d[1]+=d[5],d[5]=v,v=r.SQRT2*(d[16]-d[20]),d[16]+=d[20],d[20]=v,v=r.SQRT2*(d[17]-d[21]),d[17]+=d[21],d[21]=v,v=-r.SQRT2*(d[8]-d[12]),d[8]+=d[12],d[12]=v-d[8],v=-r.SQRT2*(d[9]-d[13]),d[9]+=d[13],d[13]=v-d[9],v=-r.SQRT2*(d[25]-d[29]),d[25]+=d[29],d[29]=v-d[25],v=-r.SQRT2*(d[24]+d[28]),d[24]-=d[28],d[28]=v-d[24],v=d[24]-d[16],d[24]=v,v=d[20]-v,d[20]=v,v=d[28]-v,d[28]=v,v=d[25]-d[17],d[25]=v,v=d[21]-v,d[21]=v,v=d[29]-v,d[29]=v,v=d[17]-d[1],d[17]=v,v=d[9]-v,d[9]=v,v=d[25]-v,d[25]=v,v=d[5]-v,d[5]=v,v=d[21]-v,d[21]=v,v=d[13]-v,d[13]=v,v=d[29]-v,d[29]=v,v=d[1]-d[0],d[1]=v,v=d[16]-v,d[16]=v,v=d[17]-v,d[17]=v,v=d[8]-v,d[8]=v,v=d[9]-v,d[9]=v,v=d[24]-v,d[24]=v,v=d[25]-v,d[25]=v,v=d[4]-v,d[4]=v,v=d[5]-v,d[5]=v,v=d[20]-v,d[20]=v,v=d[21]-v,d[21]=v,v=d[12]-v,d[12]=v,v=d[13]-v,d[13]=v,v=d[28]-v,d[28]=v,v=d[29]-v,d[29]=v,v=d[0],d[0]+=d[31],d[31]-=v,v=d[1],d[1]+=d[30],d[30]-=v,v=d[16],d[16]+=d[15],d[15]-=v,v=d[17],d[17]+=d[14],d[14]-=v,v=d[8],d[8]+=d[23],d[23]-=v,v=d[9],d[9]+=d[22],d[22]-=v,v=d[24],d[24]+=d[7],d[7]-=v,v=d[25],d[25]+=d[6],d[6]-=v,v=d[4],d[4]+=d[27],d[27]-=v,v=d[5],d[5]+=d[26],d[26]-=v,v=d[20],d[20]+=d[11],d[11]-=v,v=d[21],d[21]+=d[10],d[10]-=v,v=d[12],d[12]+=d[19],d[19]-=v,v=d[13],d[13]+=d[18],d[18]-=v,v=d[28],d[28]+=d[3],d[3]-=v,v=d[29],d[29]+=d[2],d[2]-=v}}function g(b,w){for(var d=0;d<3;d++){var $,R,N,U,q,W;U=b[w+6]*f[i.SHORT_TYPE][0]-b[w+15],$=b[w+0]*f[i.SHORT_TYPE][2]-b[w+9],R=U+$,N=U-$,U=b[w+15]*f[i.SHORT_TYPE][0]+b[w+6],$=b[w+9]*f[i.SHORT_TYPE][2]+b[w+0],q=U+$,W=-U+$,$=(b[w+3]*f[i.SHORT_TYPE][1]-b[w+12])*2069978111953089e-26,U=(b[w+12]*f[i.SHORT_TYPE][1]+b[w+3])*2069978111953089e-26,b[w+0]=R*190752519173728e-25+$,b[w+15]=-q*190752519173728e-25+U,N=N*.8660254037844387*1907525191737281e-26,q=q*.5*1907525191737281e-26+U,b[w+3]=N-q,b[w+6]=N+q,R=R*.5*1907525191737281e-26-$,W=W*.8660254037844387*1907525191737281e-26,b[w+9]=R+W,b[w+12]=R-W,w++}}function h(b,w,d){var $,R;{var N,U,q,W,se,V,v,L;N=d[17]-d[9],q=d[15]-d[11],W=d[14]-d[12],se=d[0]+d[8],V=d[1]+d[7],v=d[2]+d[6],L=d[3]+d[5],b[w+17]=se+v-L-(V-d[4]),R=(se+v-L)*_[19]+(V-d[4]),$=(N-q-W)*_[18],b[w+5]=$+R,b[w+6]=$-R,U=(d[16]-d[10])*_[18],V=V*_[19]+d[4],$=N*_[12]+U+q*_[13]+W*_[14],R=-se*_[16]+V-v*_[17]+L*_[15],b[w+1]=$+R,b[w+2]=$-R,$=N*_[13]-U-q*_[14]+W*_[12],R=-se*_[17]+V-v*_[15]+L*_[16],b[w+9]=$+R,b[w+10]=$-R,$=N*_[14]-U+q*_[12]-W*_[13],R=se*_[15]-V+v*_[16]-L*_[17],b[w+13]=$+R,b[w+14]=$-R}{var G,X,K,J,F,E,x,T;G=d[8]-d[0],K=d[6]-d[2],J=d[5]-d[3],F=d[17]+d[9],E=d[16]+d[10],x=d[15]+d[11],T=d[14]+d[12],b[w+0]=F+x+T+(E+d[13]),$=(F+x+T)*_[19]-(E+d[13]),R=(G-K+J)*_[18],b[w+11]=$+R,b[w+12]=$-R,X=(d[7]-d[1])*_[18],E=d[13]-E*_[19],$=F*_[15]-E+x*_[16]+T*_[17],R=G*_[14]+X+K*_[12]+J*_[13],b[w+3]=$+R,b[w+4]=$-R,$=-F*_[17]+E-x*_[15]-T*_[16],R=G*_[13]+X-K*_[14]-J*_[12],b[w+7]=$+R,b[w+8]=$-R,$=-F*_[16]+E-x*_[17]-T*_[15],R=G*_[12]-X+K*_[13]-J*_[14],b[w+15]=$+R,b[w+16]=$-R}}this.mdct_sub48=function(b,w,d){for(var $=w,R=286,N=0;N<b.channels_out;N++){for(var U=0;U<b.mode_gr;U++){for(var q,W=b.l3_side.tt[U][N],se=W.xr,V=0,v=b.sb_sample[N][1-U],L=0,G=0;G<18/2;G++)for(M($,R,v[L]),M($,R+32,v[L+1]),L+=2,R+=64,q=1;q<32;q+=2)v[L-1][q]*=-1;for(q=0;q<32;q++,V+=18){var X=W.block_type,K=b.sb_sample[N][U],J=b.sb_sample[N][1-U];if(W.mixed_block_flag!=0&&q<2&&(X=0),b.amp_filter[q]<1e-12)a.fill(se,V+0,V+18,0);else{if(b.amp_filter[q]<1)for(var G=0;G<18;G++)J[G][I[q]]*=b.amp_filter[q];if(X==i.SHORT_TYPE){for(var G=-l/4;G<0;G++){var F=f[i.SHORT_TYPE][G+3];se[V+G*3+9]=K[9+G][I[q]]*F-K[8-G][I[q]],se[V+G*3+18]=K[14-G][I[q]]*F+K[15+G][I[q]],se[V+G*3+10]=K[15+G][I[q]]*F-K[14-G][I[q]],se[V+G*3+19]=J[2-G][I[q]]*F+J[3+G][I[q]],se[V+G*3+11]=J[3+G][I[q]]*F-J[2-G][I[q]],se[V+G*3+20]=J[8-G][I[q]]*F+J[9+G][I[q]]}g(se,V)}else{for(var E=n(18),G=-c/4;G<0;G++){var x,T;x=f[X][G+27]*J[G+9][I[q]]+f[X][G+36]*J[8-G][I[q]],T=f[X][G+9]*K[G+9][I[q]]-f[X][G+18]*K[8-G][I[q]],E[G+9]=x-T*p[3+G+9],E[G+18]=x*p[3+G+9]+T}h(se,V,E)}}if(X!=i.SHORT_TYPE&&q!=0)for(var G=7;G>=0;--G){var k,z;k=se[V+G]*S[20+G]+se[V+-1-G]*y[28+G],z=se[V+G]*y[28+G]-se[V+-1-G]*S[20+G],se[V+-1-G]=k,se[V+G]=z}}}if($=d,R=286,b.mode_gr==1)for(var te=0;te<18;te++)t.arraycopy(b.sb_sample[N][1][te],0,b.sb_sample[N][0][te],0,32)}}}return uo=s,uo}var lo,E0;function uh(){if(E0)return lo;E0=1;var e=Gt(),t=Et,r=t.System,a=t.new_float,n=t.new_float_n;function i(){this.l=a(e.SBMAX_l),this.s=n([e.SBMAX_s,3]);var s=this;this.assign=function(o){r.arraycopy(o.l,0,s.l,0,e.SBMAX_l);for(var l=0;l<e.SBMAX_s;l++)for(var c=0;c<3;c++)s.s[l][c]=o.s[l][c]}}return lo=i,lo}var po,I0;function X_(){if(I0)return po;I0=1;var e=uh();function t(){this.thm=new e,this.en=new e}return po=t,po}function wr(e){var t=e;this.ordinal=function(){return t}}wr.STEREO=new wr(0);wr.JOINT_STEREO=new wr(1);wr.DUAL_CHANNEL=new wr(2);wr.MONO=new wr(3);wr.NOT_SET=new wr(4);var un=wr,fo,A0;function Gt(){if(A0)return fo;A0=1;var e=Et,t=e.System,r=e.VbrMode,a=e.new_array_n,n=e.new_float,i=e.new_float_n,s=e.new_int,o=e.assert;l.ENCDELAY=576,l.POSTDELAY=1152,l.MDCTDELAY=48,l.FFTOFFSET=224+l.MDCTDELAY,l.DECDELAY=528,l.SBLIMIT=32,l.CBANDS=64,l.SBPSY_l=21,l.SBPSY_s=12,l.SBMAX_l=22,l.SBMAX_s=13,l.PSFB21=6,l.PSFB12=6,l.BLKSIZE=1024,l.HBLKSIZE=l.BLKSIZE/2+1,l.BLKSIZE_s=256,l.HBLKSIZE_s=l.BLKSIZE_s/2+1,l.NORM_TYPE=0,l.START_TYPE=1,l.SHORT_TYPE=2,l.STOP_TYPE=3,l.MPG_MD_LR_LR=0,l.MPG_MD_LR_I=1,l.MPG_MD_MS_LR=2,l.MPG_MD_MS_I=3,l.fircoef=[-.0207887*5,-.0378413*5,-.0432472*5,-.031183*5,779609e-23*5,.0467745*5,.10091*5,.151365*5,.187098*5];function l(){var c=j_(),f=X_(),p=un,_=l.FFTOFFSET,S=l.MPG_MD_MS_LR,y=null;this.psy=null;var I=null,M=null,g=null;this.setModules=function($,R,N,U){y=$,this.psy=R,I=R,M=U,g=N};var h=new c;function b($){var R,N;if($.ATH.useAdjust==0){$.ATH.adjust=1;return}if(N=$.loudness_sq[0][0],R=$.loudness_sq[1][0],$.channels_out==2?(N+=$.loudness_sq[0][1],R+=$.loudness_sq[1][1]):(N+=N,R+=R),$.mode_gr==2&&(N=Math.max(N,R)),N*=.5,N*=$.ATH.aaSensitivityP,N>.03125)$.ATH.adjust>=1?$.ATH.adjust=1:$.ATH.adjust<$.ATH.adjustLimit&&($.ATH.adjust=$.ATH.adjustLimit),$.ATH.adjustLimit=1;else{var U=31.98*N+625e-6;$.ATH.adjust>=U?($.ATH.adjust*=U*.075+.925,$.ATH.adjust<U&&($.ATH.adjust=U)):$.ATH.adjustLimit>=U?$.ATH.adjust=U:$.ATH.adjust<$.ATH.adjustLimit&&($.ATH.adjust=$.ATH.adjustLimit),$.ATH.adjustLimit=U}}function w($){var R,N;for(o(0<=$.bitrate_index&&$.bitrate_index<16),o(0<=$.mode_ext&&$.mode_ext<4),$.bitrate_stereoMode_Hist[$.bitrate_index][4]++,$.bitrate_stereoMode_Hist[15][4]++,$.channels_out==2&&($.bitrate_stereoMode_Hist[$.bitrate_index][$.mode_ext]++,$.bitrate_stereoMode_Hist[15][$.mode_ext]++),R=0;R<$.mode_gr;++R)for(N=0;N<$.channels_out;++N){var U=$.l3_side.tt[R][N].block_type|0;$.l3_side.tt[R][N].mixed_block_flag!=0&&(U=4),$.bitrate_blockType_Hist[$.bitrate_index][U]++,$.bitrate_blockType_Hist[$.bitrate_index][5]++,$.bitrate_blockType_Hist[15][U]++,$.bitrate_blockType_Hist[15][5]++}}function d($,R){var N=$.internal_flags,U,q;if(N.lame_encode_frame_init==0){var W,se,V=n(2014),v=n(2014);for(N.lame_encode_frame_init=1,W=0,se=0;W<286+576*(1+N.mode_gr);++W)W<576*N.mode_gr?(V[W]=0,N.channels_out==2&&(v[W]=0)):(V[W]=R[0][se],N.channels_out==2&&(v[W]=R[1][se]),++se);for(q=0;q<N.mode_gr;q++)for(U=0;U<N.channels_out;U++)N.l3_side.tt[q][U].block_type=l.SHORT_TYPE;h.mdct_sub48(N,V,v),o(576>=l.FFTOFFSET),o(N.mf_size>=l.BLKSIZE+$.framesize-l.FFTOFFSET),o(N.mf_size>=512+$.framesize-32)}}this.lame_encode_mp3_frame=function($,R,N,U,q,W){var se,V=a([2,2]);V[0][0]=new f,V[0][1]=new f,V[1][0]=new f,V[1][1]=new f;var v=a([2,2]);v[0][0]=new f,v[0][1]=new f,v[1][0]=new f,v[1][1]=new f;var L,G=[null,null],X=$.internal_flags,K=i([2,4]),J=[.5,.5],F=[[0,0],[0,0]],E=[[0,0],[0,0]],x,T,k;if(G[0]=R,G[1]=N,X.lame_encode_frame_init==0&&d($,G),X.padding=0,(X.slot_lag-=X.frac_SpF)<0&&(X.slot_lag+=$.out_samplerate,X.padding=1),X.psymodel!=0){var z,te=[null,null],le=0,Z=s(2);for(k=0;k<X.mode_gr;k++){for(T=0;T<X.channels_out;T++)te[T]=G[T],le=576+k*576-l.FFTOFFSET;if($.VBR==r.vbr_mtrh||$.VBR==r.vbr_mt?z=I.L3psycho_anal_vbr($,te,le,k,V,v,F[k],E[k],K[k],Z):z=I.L3psycho_anal_ns($,te,le,k,V,v,F[k],E[k],K[k],Z),z!=0)return-4;for($.mode==p.JOINT_STEREO&&(J[k]=K[k][2]+K[k][3],J[k]>0&&(J[k]=K[k][3]/J[k])),T=0;T<X.channels_out;T++){var ee=X.l3_side.tt[k][T];ee.block_type=Z[T],ee.mixed_block_flag=0}}}else for(k=0;k<X.mode_gr;k++)for(T=0;T<X.channels_out;T++)X.l3_side.tt[k][T].block_type=l.NORM_TYPE,X.l3_side.tt[k][T].mixed_block_flag=0,E[k][T]=F[k][T]=700;if(b(X),h.mdct_sub48(X,G[0],G[1]),X.mode_ext=l.MPG_MD_LR_LR,$.force_ms)X.mode_ext=l.MPG_MD_MS_LR;else if($.mode==p.JOINT_STEREO){var _e=0,ye=0;for(k=0;k<X.mode_gr;k++)for(T=0;T<X.channels_out;T++)_e+=E[k][T],ye+=F[k][T];if(_e<=1*ye){var Ie=X.l3_side.tt[0],ze=X.l3_side.tt[X.mode_gr-1];Ie[0].block_type==Ie[1].block_type&&ze[0].block_type==ze[1].block_type&&(X.mode_ext=l.MPG_MD_MS_LR)}}if(X.mode_ext==S?(L=v,x=E):(L=V,x=F),$.analysis&&X.pinfo!=null)for(k=0;k<X.mode_gr;k++)for(T=0;T<X.channels_out;T++)X.pinfo.ms_ratio[k]=X.ms_ratio[k],X.pinfo.ms_ener_ratio[k]=J[k],X.pinfo.blocktype[k][T]=X.l3_side.tt[k][T].block_type,X.pinfo.pe[k][T]=x[k][T],t.arraycopy(X.l3_side.tt[k][T].xr,0,X.pinfo.xr[k][T],0,576),X.mode_ext==S&&(X.pinfo.ers[k][T]=X.pinfo.ers[k][T+2],t.arraycopy(X.pinfo.energy[k][T+2],0,X.pinfo.energy[k][T],0,X.pinfo.energy[k][T].length));if($.VBR==r.vbr_off||$.VBR==r.vbr_abr){var Be,Ae;for(Be=0;Be<18;Be++)X.nsPsy.pefirbuf[Be]=X.nsPsy.pefirbuf[Be+1];for(Ae=0,k=0;k<X.mode_gr;k++)for(T=0;T<X.channels_out;T++)Ae+=x[k][T];for(X.nsPsy.pefirbuf[18]=Ae,Ae=X.nsPsy.pefirbuf[9],Be=0;Be<9;Be++)Ae+=(X.nsPsy.pefirbuf[Be]+X.nsPsy.pefirbuf[18-Be])*l.fircoef[Be];for(Ae=670*5*X.mode_gr*X.channels_out/Ae,k=0;k<X.mode_gr;k++)for(T=0;T<X.channels_out;T++)x[k][T]*=Ae}if(X.iteration_loop.iteration_loop($,x,J,L),y.format_bitstream($),se=y.copy_buffer(X,U,q,W,1),$.bWriteVbrTag&&M.addVbrFrame($),$.analysis&&X.pinfo!=null){for(T=0;T<X.channels_out;T++){var qe;for(qe=0;qe<_;qe++)X.pinfo.pcmdata[T][qe]=X.pinfo.pcmdata[T][qe+$.framesize];for(qe=_;qe<1600;qe++)X.pinfo.pcmdata[T][qe]=G[T][qe-_]}g.set_frame_pinfo($,L)}return w(X),se}}return fo=l,fo}var lh=Et,B0=lh.Util,R0=lh.new_float,Mt=Gt();function K_(){var e=R0(Mt.BLKSIZE),t=R0(Mt.BLKSIZE_s/2),r=[.9238795325112867,.3826834323650898,.9951847266721969,.0980171403295606,.9996988186962042,.02454122852291229,.9999811752826011,.006135884649154475];function a(i,s,o){var l=0,c,f,p;o<<=1;var _=s+o;c=4;do{var S,y,I,M,g,h,b;b=c>>1,M=c,g=c<<1,h=g+M,c=g<<1,f=s,p=f+b;do{var w,d,$,R;d=i[f+0]-i[f+M],w=i[f+0]+i[f+M],R=i[f+g]-i[f+h],$=i[f+g]+i[f+h],i[f+g]=w-$,i[f+0]=w+$,i[f+h]=d-R,i[f+M]=d+R,d=i[p+0]-i[p+M],w=i[p+0]+i[p+M],R=B0.SQRT2*i[p+h],$=B0.SQRT2*i[p+g],i[p+g]=w-$,i[p+0]=w+$,i[p+h]=d-R,i[p+M]=d+R,p+=c,f+=c}while(f<_);for(y=r[l+0],S=r[l+1],I=1;I<b;I++){var N,U;N=1-2*S*S,U=2*S*y,f=s+I,p=s+M-I;do{var q,W,se,w,d,V,$,v,R,L;W=U*i[f+M]-N*i[p+M],q=N*i[f+M]+U*i[p+M],d=i[f+0]-q,w=i[f+0]+q,V=i[p+0]-W,se=i[p+0]+W,W=U*i[f+h]-N*i[p+h],q=N*i[f+h]+U*i[p+h],R=i[f+g]-q,$=i[f+g]+q,L=i[p+g]-W,v=i[p+g]+W,W=S*$-y*L,q=y*$+S*L,i[f+g]=w-q,i[f+0]=w+q,i[p+h]=V-W,i[p+M]=V+W,W=y*v-S*R,q=S*v+y*R,i[p+g]=se-q,i[p+0]=se+q,i[f+h]=d-W,i[f+M]=d+W,p+=c,f+=c}while(f<_);N=y,y=N*r[l+0]-S*r[l+1],S=N*r[l+1]+S*r[l+0]}l+=2}while(c<o)}var n=[0,128,64,192,32,160,96,224,16,144,80,208,48,176,112,240,8,136,72,200,40,168,104,232,24,152,88,216,56,184,120,248,4,132,68,196,36,164,100,228,20,148,84,212,52,180,116,244,12,140,76,204,44,172,108,236,28,156,92,220,60,188,124,252,2,130,66,194,34,162,98,226,18,146,82,210,50,178,114,242,10,138,74,202,42,170,106,234,26,154,90,218,58,186,122,250,6,134,70,198,38,166,102,230,22,150,86,214,54,182,118,246,14,142,78,206,46,174,110,238,30,158,94,222,62,190,126,254];this.fft_short=function(i,s,o,l,c){for(var f=0;f<3;f++){var p=Mt.BLKSIZE_s/2,_=65535&576/3*(f+1),S=Mt.BLKSIZE_s/8-1;do{var y,I,M,g,h,b=n[S<<2]&255;y=t[b]*l[o][c+b+_],h=t[127-b]*l[o][c+b+_+128],I=y-h,y=y+h,M=t[b+64]*l[o][c+b+_+64],h=t[63-b]*l[o][c+b+_+192],g=M-h,M=M+h,p-=4,s[f][p+0]=y+M,s[f][p+2]=y-M,s[f][p+1]=I+g,s[f][p+3]=I-g,y=t[b+1]*l[o][c+b+_+1],h=t[126-b]*l[o][c+b+_+129],I=y-h,y=y+h,M=t[b+65]*l[o][c+b+_+65],h=t[62-b]*l[o][c+b+_+193],g=M-h,M=M+h,s[f][p+Mt.BLKSIZE_s/2+0]=y+M,s[f][p+Mt.BLKSIZE_s/2+2]=y-M,s[f][p+Mt.BLKSIZE_s/2+1]=I+g,s[f][p+Mt.BLKSIZE_s/2+3]=I-g}while(--S>=0);a(s[f],p,Mt.BLKSIZE_s/2)}},this.fft_long=function(i,s,o,l,c){var f=Mt.BLKSIZE/8-1,p=Mt.BLKSIZE/2;do{var _,S,y,I,M,g=n[f]&255;_=e[g]*l[o][c+g],M=e[g+512]*l[o][c+g+512],S=_-M,_=_+M,y=e[g+256]*l[o][c+g+256],M=e[g+768]*l[o][c+g+768],I=y-M,y=y+M,p-=4,s[p+0]=_+y,s[p+2]=_-y,s[p+1]=S+I,s[p+3]=S-I,_=e[g+1]*l[o][c+g+1],M=e[g+513]*l[o][c+g+513],S=_-M,_=_+M,y=e[g+257]*l[o][c+g+257],M=e[g+769]*l[o][c+g+769],I=y-M,y=y+M,s[p+Mt.BLKSIZE/2+0]=_+y,s[p+Mt.BLKSIZE/2+2]=_-y,s[p+Mt.BLKSIZE/2+1]=S+I,s[p+Mt.BLKSIZE/2+3]=S-I}while(--f>=0);a(s,p,Mt.BLKSIZE/2)},this.init_fft=function(i){for(var s=0;s<Mt.BLKSIZE;s++)e[s]=.42-.5*Math.cos(2*Math.PI*(s+.5)/Mt.BLKSIZE)+.08*Math.cos(4*Math.PI*(s+.5)/Mt.BLKSIZE);for(var s=0;s<Mt.BLKSIZE_s/2;s++)t[s]=.5*(1-Math.cos(2*Math.PI*(s+.5)/Mt.BLKSIZE_s))}}var Y_=K_,Or=Et,ka=Or.VbrMode,M0=Or.Float,Ta=Or.ShortBlock,Zt=Or.Util,Z_=Or.Arrays,Ot=Or.new_float,or=Or.new_float_n,ua=Or.new_int,it=Or.assert,Q_=Y_,he=Gt();function J_(){var e=un,t=new Q_,r=2.302585092994046,a=2,n=16,i=2,s=16,o=.34,l=1/(14752*14752)/(he.BLKSIZE/2),c=.01,f=.8,p=.6,_=.3,S=3.5,y=21,I=.2302585093;function M(D){return D}function g(D,P){for(var Y=0,Q=0;Q<he.BLKSIZE/2;++Q)Y+=D[Q]*P.ATH.eql_w[Q];return Y*=l,Y}function h(D,P,Y,Q,ie,j,ae,oe,ne,ce,ue){var fe=D.internal_flags;if(ne<2)t.fft_long(fe,Q[ie],ne,ce,ue),t.fft_short(fe,j[ae],ne,ce,ue);else if(ne==2){for(var ke=he.BLKSIZE-1;ke>=0;--ke){var Xe=Q[ie+0][ke],me=Q[ie+1][ke];Q[ie+0][ke]=(Xe+me)*Zt.SQRT2*.5,Q[ie+1][ke]=(Xe-me)*Zt.SQRT2*.5}for(var We=2;We>=0;--We)for(var ke=he.BLKSIZE_s-1;ke>=0;--ke){var Xe=j[ae+0][We][ke],me=j[ae+1][We][ke];j[ae+0][We][ke]=(Xe+me)*Zt.SQRT2*.5,j[ae+1][We][ke]=(Xe-me)*Zt.SQRT2*.5}}P[0]=Q[ie+0][0],P[0]*=P[0];for(var ke=he.BLKSIZE/2-1;ke>=0;--ke){var de=Q[ie+0][he.BLKSIZE/2-ke],Oe=Q[ie+0][he.BLKSIZE/2+ke];P[he.BLKSIZE/2-ke]=(de*de+Oe*Oe)*.5}for(var We=2;We>=0;--We){Y[We][0]=j[ae+0][We][0],Y[We][0]*=Y[We][0];for(var ke=he.BLKSIZE_s/2-1;ke>=0;--ke){var de=j[ae+0][We][he.BLKSIZE_s/2-ke],Oe=j[ae+0][We][he.BLKSIZE_s/2+ke];Y[We][he.BLKSIZE_s/2-ke]=(de*de+Oe*Oe)*.5}}{for(var Je=0,ke=11;ke<he.HBLKSIZE;ke++)Je+=P[ke];fe.tot_ener[ne]=Je}if(D.analysis){for(var ke=0;ke<he.HBLKSIZE;ke++)fe.pinfo.energy[oe][ne][ke]=fe.pinfo.energy_save[ne][ke],fe.pinfo.energy_save[ne][ke]=P[ke];fe.pinfo.pe[oe][ne]=fe.pe[ne]}D.athaa_loudapprox==2&&ne<2&&(fe.loudness_sq[oe][ne]=fe.loudness_sq_save[ne],fe.loudness_sq_save[ne]=g(P,fe))}var b=8,w=23,d=15,$,R,N,U=[1,.79433,.63096,.63096,.63096,.63096,.63096,.25119,.11749];function q(){$=Math.pow(10,(b+1)/16),R=Math.pow(10,(w+1)/16),N=Math.pow(10,d/10)}var W=[3.3246*3.3246,3.23837*3.23837,3.15437*3.15437,3.00412*3.00412,2.86103*2.86103,2.65407*2.65407,2.46209*2.46209,2.284*2.284,2.11879*2.11879,1.96552*1.96552,1.82335*1.82335,1.69146*1.69146,1.56911*1.56911,1.46658*1.46658,1.37074*1.37074,1.31036*1.31036,1.25264*1.25264,1.20648*1.20648,1.16203*1.16203,1.12765*1.12765,1.09428*1.09428,1.0659*1.0659,1.03826*1.03826,1.01895*1.01895,1],se=[1.33352*1.33352,1.35879*1.35879,1.38454*1.38454,1.39497*1.39497,1.40548*1.40548,1.3537*1.3537,1.30382*1.30382,1.22321*1.22321,1.14758*1.14758,1],V=[2.35364*2.35364,2.29259*2.29259,2.23313*2.23313,2.12675*2.12675,2.02545*2.02545,1.87894*1.87894,1.74303*1.74303,1.61695*1.61695,1.49999*1.49999,1.39148*1.39148,1.29083*1.29083,1.19746*1.19746,1.11084*1.11084,1.03826*1.03826];function v(D,P,Y,Q,ie,j){var ae;if(P>D)if(P<D*R)ae=P/D;else return D+P;else{if(D>=P*R)return D+P;ae=D/P}if(D+=P,Q+3<=6){if(ae>=$)return D;var oe=0|Zt.FAST_LOG10_X(ae,16);return D*se[oe]}var oe=0|Zt.FAST_LOG10_X(ae,16);if(j!=0?P=ie.ATH.cb_s[Y]*ie.ATH.adjust:P=ie.ATH.cb_l[Y]*ie.ATH.adjust,D<N*P){if(D>P){var ne,ce;return ne=1,oe<=13&&(ne=V[oe]),ce=Zt.FAST_LOG10_X(D/P,10/15),D*((W[oe]-ne)*ce+ne)}return oe>13?D:D*V[oe]}return D*W[oe]}var L=[1.33352*1.33352,1.35879*1.35879,1.38454*1.38454,1.39497*1.39497,1.40548*1.40548,1.3537*1.3537,1.30382*1.30382,1.22321*1.22321,1.14758*1.14758,1];function G(D,P,Y){var Q;if(D<0&&(D=0),P<0&&(P=0),D<=0)return P;if(P<=0)return D;if(P>D?Q=P/D:Q=D/P,-2<=Y&&Y<=2){if(Q>=$)return D+P;var ie=0|Zt.FAST_LOG10_X(Q,16);return(D+P)*L[ie]}return Q<R?D+P:(D<P&&(D=P),D)}function X(D,P){var Y=D.internal_flags;if(Y.channels_out>1){for(var Q=0;Q<he.SBMAX_l;Q++){var ie=Y.thm[0].l[Q],j=Y.thm[1].l[Q];Y.thm[0].l[Q]+=j*P,Y.thm[1].l[Q]+=ie*P}for(var Q=0;Q<he.SBMAX_s;Q++)for(var ae=0;ae<3;ae++){var ie=Y.thm[0].s[Q][ae],j=Y.thm[1].s[Q][ae];Y.thm[0].s[Q][ae]+=j*P,Y.thm[1].s[Q][ae]+=ie*P}}}function K(D){for(var P=0;P<he.SBMAX_l;P++)if(!(D.thm[0].l[P]>1.58*D.thm[1].l[P]||D.thm[1].l[P]>1.58*D.thm[0].l[P])){var Y=D.mld_l[P]*D.en[3].l[P],Q=Math.max(D.thm[2].l[P],Math.min(D.thm[3].l[P],Y));Y=D.mld_l[P]*D.en[2].l[P];var ie=Math.max(D.thm[3].l[P],Math.min(D.thm[2].l[P],Y));D.thm[2].l[P]=Q,D.thm[3].l[P]=ie}for(var P=0;P<he.SBMAX_s;P++)for(var j=0;j<3;j++)if(!(D.thm[0].s[P][j]>1.58*D.thm[1].s[P][j]||D.thm[1].s[P][j]>1.58*D.thm[0].s[P][j])){var Y=D.mld_s[P]*D.en[3].s[P][j],Q=Math.max(D.thm[2].s[P][j],Math.min(D.thm[3].s[P][j],Y));Y=D.mld_s[P]*D.en[2].s[P][j];var ie=Math.max(D.thm[3].s[P][j],Math.min(D.thm[2].s[P][j],Y));D.thm[2].s[P][j]=Q,D.thm[3].s[P][j]=ie}}function J(D,P,Y){var Q=P,ie=Math.pow(10,Y);P*=2,Q*=2;for(var j=0;j<he.SBMAX_l;j++){var ae,oe,ne,ce;if(ce=D.ATH.cb_l[D.bm_l[j]]*ie,ae=Math.min(Math.max(D.thm[0].l[j],ce),Math.max(D.thm[1].l[j],ce)),oe=Math.max(D.thm[2].l[j],ce),ne=Math.max(D.thm[3].l[j],ce),ae*P<oe+ne){var ue=ae*Q/(oe+ne);oe*=ue,ne*=ue}D.thm[2].l[j]=Math.min(oe,D.thm[2].l[j]),D.thm[3].l[j]=Math.min(ne,D.thm[3].l[j])}ie*=he.BLKSIZE_s/he.BLKSIZE;for(var j=0;j<he.SBMAX_s;j++)for(var fe=0;fe<3;fe++){var ae,oe,ne,ce;if(ce=D.ATH.cb_s[D.bm_s[j]]*ie,ae=Math.min(Math.max(D.thm[0].s[j][fe],ce),Math.max(D.thm[1].s[j][fe],ce)),oe=Math.max(D.thm[2].s[j][fe],ce),ne=Math.max(D.thm[3].s[j][fe],ce),ae*P<oe+ne){var ue=ae*P/(oe+ne);oe*=ue,ne*=ue}D.thm[2].s[j][fe]=Math.min(D.thm[2].s[j][fe],oe),D.thm[3].s[j][fe]=Math.min(D.thm[3].s[j][fe],ne)}}function F(D,P,Y,Q,ie){var j,ae,oe=0,ne=0;for(j=ae=0;j<he.SBMAX_s;++ae,++j){for(var ce=D.bo_s[j],ue=D.npart_s,fe=ce<ue?ce:ue;ae<fe;)it(P[ae]>=0),it(Y[ae]>=0),oe+=P[ae],ne+=Y[ae],ae++;if(D.en[Q].s[j][ie]=oe,D.thm[Q].s[j][ie]=ne,ae>=ue){++j;break}it(P[ae]>=0),it(Y[ae]>=0);{var ke=D.PSY.bo_s_weight[j],Xe=1-ke;oe=ke*P[ae],ne=ke*Y[ae],D.en[Q].s[j][ie]+=oe,D.thm[Q].s[j][ie]+=ne,oe=Xe*P[ae],ne=Xe*Y[ae]}}for(;j<he.SBMAX_s;++j)D.en[Q].s[j][ie]=0,D.thm[Q].s[j][ie]=0}function E(D,P,Y,Q){var ie,j,ae=0,oe=0;for(ie=j=0;ie<he.SBMAX_l;++j,++ie){for(var ne=D.bo_l[ie],ce=D.npart_l,ue=ne<ce?ne:ce;j<ue;)it(P[j]>=0),it(Y[j]>=0),ae+=P[j],oe+=Y[j],j++;if(D.en[Q].l[ie]=ae,D.thm[Q].l[ie]=oe,j>=ce){++ie;break}it(P[j]>=0),it(Y[j]>=0);{var fe=D.PSY.bo_l_weight[ie],ke=1-fe;ae=fe*P[j],oe=fe*Y[j],D.en[Q].l[ie]+=ae,D.thm[Q].l[ie]+=oe,ae=ke*P[j],oe=ke*Y[j]}}for(;ie<he.SBMAX_l;++ie)D.en[Q].l[ie]=0,D.thm[Q].l[ie]=0}function x(D,P,Y,Q,ie,j){var ae=D.internal_flags,oe,ne;for(ne=oe=0;ne<ae.npart_s;++ne){for(var ce=0,ue=ae.numlines_s[ne],fe=0;fe<ue;++fe,++oe){var ke=P[j][oe];ce+=ke}Y[ne]=ce}for(it(ne==ae.npart_s),oe=ne=0;ne<ae.npart_s;ne++){var Xe=ae.s3ind_s[ne][0],me=ae.s3_ss[oe++]*Y[Xe];for(++Xe;Xe<=ae.s3ind_s[ne][1];)me+=ae.s3_ss[oe]*Y[Xe],++oe,++Xe;{var We=i*ae.nb_s1[ie][ne];Q[ne]=Math.min(me,We)}if(ae.blocktype_old[ie&1]==he.SHORT_TYPE){var We=s*ae.nb_s2[ie][ne],de=Q[ne];Q[ne]=Math.min(We,de)}ae.nb_s2[ie][ne]=ae.nb_s1[ie][ne],ae.nb_s1[ie][ne]=me,it(Q[ne]>=0)}for(;ne<=he.CBANDS;++ne)Y[ne]=0,Q[ne]=0}function T(D,P,Y,Q){var ie=D.internal_flags;D.short_blocks==Ta.short_block_coupled&&!(P[0]!=0&&P[1]!=0)&&(P[0]=P[1]=0);for(var j=0;j<ie.channels_out;j++)Q[j]=he.NORM_TYPE,D.short_blocks==Ta.short_block_dispensed&&(P[j]=1),D.short_blocks==Ta.short_block_forced&&(P[j]=0),P[j]!=0?(it(ie.blocktype_old[j]!=he.START_TYPE),ie.blocktype_old[j]==he.SHORT_TYPE&&(Q[j]=he.STOP_TYPE)):(Q[j]=he.SHORT_TYPE,ie.blocktype_old[j]==he.NORM_TYPE&&(ie.blocktype_old[j]=he.START_TYPE),ie.blocktype_old[j]==he.STOP_TYPE&&(ie.blocktype_old[j]=he.SHORT_TYPE)),Y[j]=ie.blocktype_old[j],ie.blocktype_old[j]=Q[j]}function k(D,P,Y){return Y>=1?D:Y<=0?P:P>0?Math.pow(D/P,Y)*P:0}var z=[11.8,13.6,17.2,32,46.5,51.3,57.5,67.1,71.5,84.6,97.6,130];function te(D,P){for(var Y=309.07,Q=0;Q<he.SBMAX_s-1;Q++)for(var ie=0;ie<3;ie++){var j=D.thm.s[Q][ie];if(j>0){var ae=j*P,oe=D.en.s[Q][ie];oe>ae&&(oe>ae*1e10?Y+=z[Q]*(10*r):Y+=z[Q]*Zt.FAST_LOG10(oe/ae))}}return Y}var le=[6.8,5.8,5.8,6.4,6.5,9.9,12.1,14.4,15,18.9,21.6,26.9,34.2,40.2,46.8,56.5,60.7,73.9,85.7,93.4,126.1];function Z(D,P){for(var Y=281.0575,Q=0;Q<he.SBMAX_l-1;Q++){var ie=D.thm.l[Q];if(ie>0){var j=ie*P,ae=D.en.l[Q];ae>j&&(ae>j*1e10?Y+=le[Q]*(10*r):Y+=le[Q]*Zt.FAST_LOG10(ae/j))}}return Y}function ee(D,P,Y,Q,ie){var j,ae;for(j=ae=0;j<D.npart_l;++j){var oe=0,ne=0,ce;for(ce=0;ce<D.numlines_l[j];++ce,++ae){var ue=P[ae];oe+=ue,ne<ue&&(ne=ue)}Y[j]=oe,Q[j]=ne,ie[j]=oe*D.rnumlines_l[j],it(D.rnumlines_l[j]>=0),it(Y[j]>=0),it(Q[j]>=0),it(ie[j]>=0)}}function _e(D,P,Y,Q){var ie=U.length-1,j=0,ae=Y[j]+Y[j+1];if(ae>0){var oe=P[j];oe<P[j+1]&&(oe=P[j+1]),it(D.numlines_l[j]+D.numlines_l[j+1]-1>0),ae=20*(oe*2-ae)/(ae*(D.numlines_l[j]+D.numlines_l[j+1]-1));var ne=0|ae;ne>ie&&(ne=ie),Q[j]=ne}else Q[j]=0;for(j=1;j<D.npart_l-1;j++)if(ae=Y[j-1]+Y[j]+Y[j+1],ae>0){var oe=P[j-1];oe<P[j]&&(oe=P[j]),oe<P[j+1]&&(oe=P[j+1]),it(D.numlines_l[j-1]+D.numlines_l[j]+D.numlines_l[j+1]-1>0),ae=20*(oe*3-ae)/(ae*(D.numlines_l[j-1]+D.numlines_l[j]+D.numlines_l[j+1]-1));var ne=0|ae;ne>ie&&(ne=ie),Q[j]=ne}else Q[j]=0;if(it(j==D.npart_l-1),ae=Y[j-1]+Y[j],ae>0){var oe=P[j-1];oe<P[j]&&(oe=P[j]),it(D.numlines_l[j-1]+D.numlines_l[j]-1>0),ae=20*(oe*2-ae)/(ae*(D.numlines_l[j-1]+D.numlines_l[j]-1));var ne=0|ae;ne>ie&&(ne=ie),Q[j]=ne}else Q[j]=0;it(j==D.npart_l-1)}var ye=[-865163e-23*2,-.00851586*2,-674764e-23*2,.0209036*2,-336639e-22*2,-.0438162*2,-154175e-22*2,.0931738*2,-552212e-22*2,-.313819*2];this.L3psycho_anal_ns=function(D,P,Y,Q,ie,j,ae,oe,ne,ce){var ue=D.internal_flags,fe=or([2,he.BLKSIZE]),ke=or([2,3,he.BLKSIZE_s]),Xe=Ot(he.CBANDS+1),me=Ot(he.CBANDS+1),We=Ot(he.CBANDS+2),de=ua(2),Oe=ua(2),Je,we,De,ve,Ke,gt,Ee,et,at=or([2,576]),$t,Ht=ua(he.CBANDS+2),St=ua(he.CBANDS+2);for(Z_.fill(St,0),Je=ue.channels_out,D.mode==e.JOINT_STEREO&&(Je=4),D.VBR==ka.vbr_off?$t=ue.ResvMax==0?0:ue.ResvSize/ue.ResvMax*.5:D.VBR==ka.vbr_rh||D.VBR==ka.vbr_mtrh||D.VBR==ka.vbr_mt?$t=.6:$t=1,we=0;we<ue.channels_out;we++){var xt=P[we],It=Y+576-350-y+192;for(ve=0;ve<576;ve++){var jt,kt;for(jt=xt[It+ve+10],kt=0,Ke=0;Ke<(y-1)/2-1;Ke+=2)jt+=ye[Ke]*(xt[It+ve+Ke]+xt[It+ve+y-Ke]),kt+=ye[Ke+1]*(xt[It+ve+Ke+1]+xt[It+ve+y-Ke-1]);at[we][ve]=jt+kt}ie[Q][we].en.assign(ue.en[we]),ie[Q][we].thm.assign(ue.thm[we]),Je>2&&(j[Q][we].en.assign(ue.en[we+2]),j[Q][we].thm.assign(ue.thm[we+2]))}for(we=0;we<Je;we++){var Xt,Kt,Dt=Ot(12),Ct=[0,0,0,0],Er=Ot(12),Ma=1,lr,dn=Ot(he.CBANDS),ca=Ot(he.CBANDS),dt=[0,0,0,0],ha=Ot(he.HBLKSIZE),Pt=or([3,he.HBLKSIZE_s]);for(it(ue.npart_s<=he.CBANDS),it(ue.npart_l<=he.CBANDS),ve=0;ve<3;ve++)Dt[ve]=ue.nsPsy.last_en_subshort[we][ve+6],it(ue.nsPsy.last_en_subshort[we][ve+4]>0),Er[ve]=Dt[ve]/ue.nsPsy.last_en_subshort[we][ve+4],Ct[0]+=Dt[ve];if(we==2)for(ve=0;ve<576;ve++){var Ut,Wr;Ut=at[0][ve],Wr=at[1][ve],at[0][ve]=Ut+Wr,at[1][ve]=Ut-Wr}{var pn=at[we&1],Gr=0;for(ve=0;ve<9;ve++){for(var si=Gr+64,zt=1;Gr<si;Gr++)zt<Math.abs(pn[Gr])&&(zt=Math.abs(pn[Gr]));ue.nsPsy.last_en_subshort[we][ve]=Dt[ve+3]=zt,Ct[1+ve/3]+=zt,zt>Dt[ve+3-2]?(it(Dt[ve+3-2]>0),zt=zt/Dt[ve+3-2]):Dt[ve+3-2]>zt*10?zt=Dt[ve+3-2]/(zt*10):zt=0,Er[ve+3]=zt}}if(D.analysis){var Ca=Er[0];for(ve=1;ve<12;ve++)Ca<Er[ve]&&(Ca=Er[ve]);ue.pinfo.ers[Q][we]=ue.pinfo.ers_save[we],ue.pinfo.ers_save[we]=Ca}for(lr=we==3?ue.nsPsy.attackthre_s:ue.nsPsy.attackthre,ve=0;ve<12;ve++)dt[ve/3]==0&&Er[ve]>lr&&(dt[ve/3]=ve%3+1);for(ve=1;ve<4;ve++){var za;Ct[ve-1]>Ct[ve]?(it(Ct[ve]>0),za=Ct[ve-1]/Ct[ve]):(it(Ct[ve-1]>0),za=Ct[ve]/Ct[ve-1]),za<1.7&&(dt[ve]=0,ve==1&&(dt[0]=0))}for(dt[0]!=0&&ue.nsPsy.lastAttacks[we]!=0&&(dt[0]=0),(ue.nsPsy.lastAttacks[we]==3||dt[0]+dt[1]+dt[2]+dt[3]!=0)&&(Ma=0,dt[1]!=0&&dt[0]!=0&&(dt[1]=0),dt[2]!=0&&dt[1]!=0&&(dt[2]=0),dt[3]!=0&&dt[2]!=0&&(dt[3]=0)),we<2?Oe[we]=Ma:Ma==0&&(Oe[0]=Oe[1]=0),ne[we]=ue.tot_ener[we],Kt=ke,Xt=fe,h(D,ha,Pt,Xt,we&1,Kt,we&1,Q,we,P,Y),ee(ue,ha,Xe,dn,ca),_e(ue,dn,ca,Ht),et=0;et<3;et++){var Oa,Lt;for(x(D,Pt,me,We,we,et),F(ue,me,We,we,et),Ee=0;Ee<he.SBMAX_s;Ee++){if(Lt=ue.thm[we].s[Ee][et],Lt*=f,dt[et]>=2||dt[et+1]==1){var Fr=et!=0?et-1:2,zt=k(ue.thm[we].s[Ee][Fr],Lt,p*$t);Lt=Math.min(Lt,zt)}if(dt[et]==1){var Fr=et!=0?et-1:2,zt=k(ue.thm[we].s[Ee][Fr],Lt,_*$t);Lt=Math.min(Lt,zt)}else if(et!=0&&dt[et-1]==3||et==0&&ue.nsPsy.lastAttacks[we]==3){var Fr=et!=2?et+1:0,zt=k(ue.thm[we].s[Ee][Fr],Lt,_*$t);Lt=Math.min(Lt,zt)}Oa=Dt[et*3+3]+Dt[et*3+4]+Dt[et*3+5],Dt[et*3+5]*6<Oa&&(Lt*=.5,Dt[et*3+4]*6<Oa&&(Lt*=.5)),ue.thm[we].s[Ee][et]=Lt}}for(ue.nsPsy.lastAttacks[we]=dt[2],gt=0,De=0;De<ue.npart_l;De++){for(var Ir=ue.s3ind[De][0],Na=Xe[Ir]*U[Ht[Ir]],Ar=ue.s3_ll[gt++]*Na;++Ir<=ue.s3ind[De][1];)Na=Xe[Ir]*U[Ht[Ir]],Ar=v(Ar,ue.s3_ll[gt++]*Na,Ir,Ir-De,ue,0);Ar*=.158489319246111,ue.blocktype_old[we&1]==he.SHORT_TYPE?We[De]=Ar:We[De]=k(Math.min(Ar,Math.min(a*ue.nb_1[we][De],n*ue.nb_2[we][De])),Ar,$t),ue.nb_2[we][De]=ue.nb_1[we][De],ue.nb_1[we][De]=Ar}for(;De<=he.CBANDS;++De)Xe[De]=0,We[De]=0;E(ue,Xe,We,we)}if((D.mode==e.STEREO||D.mode==e.JOINT_STEREO)&&D.interChRatio>0&&X(D,D.interChRatio),D.mode==e.JOINT_STEREO){var Da;K(ue),Da=D.msfix,Math.abs(Da)>0&&J(ue,Da,D.ATHlower*ue.ATH.adjust)}for(T(D,Oe,ce,de),we=0;we<Je;we++){var jr,Xr=0,_a,ma;we>1?(jr=oe,Xr=-2,_a=he.NORM_TYPE,(ce[0]==he.SHORT_TYPE||ce[1]==he.SHORT_TYPE)&&(_a=he.SHORT_TYPE),ma=j[Q][we-2]):(jr=ae,Xr=0,_a=ce[we],ma=ie[Q][we]),_a==he.SHORT_TYPE?jr[Xr+we]=te(ma,ue.masking_lower):jr[Xr+we]=Z(ma,ue.masking_lower),D.analysis&&(ue.pinfo.pe[Q][we]=jr[Xr+we])}return 0};function Ie(D,P,Y,Q,ie,j,ae,oe){var ne=D.internal_flags;if(Q<2)t.fft_long(ne,ae[oe],Q,P,Y);else if(Q==2)for(var ce=he.BLKSIZE-1;ce>=0;--ce){var ue=ae[oe+0][ce],fe=ae[oe+1][ce];ae[oe+0][ce]=(ue+fe)*Zt.SQRT2*.5,ae[oe+1][ce]=(ue-fe)*Zt.SQRT2*.5}j[0]=ae[oe+0][0],j[0]*=j[0];for(var ce=he.BLKSIZE/2-1;ce>=0;--ce){var ke=ae[oe+0][he.BLKSIZE/2-ce],Xe=ae[oe+0][he.BLKSIZE/2+ce];j[he.BLKSIZE/2-ce]=(ke*ke+Xe*Xe)*.5}{for(var me=0,ce=11;ce<he.HBLKSIZE;ce++)me+=j[ce];ne.tot_ener[Q]=me}if(D.analysis){for(var ce=0;ce<he.HBLKSIZE;ce++)ne.pinfo.energy[ie][Q][ce]=ne.pinfo.energy_save[Q][ce],ne.pinfo.energy_save[Q][ce]=j[ce];ne.pinfo.pe[ie][Q]=ne.pe[Q]}}function ze(D,P,Y,Q,ie,j,ae,oe){var ne=D.internal_flags;if(ie==0&&Q<2&&t.fft_short(ne,ae[oe],Q,P,Y),Q==2)for(var ce=he.BLKSIZE_s-1;ce>=0;--ce){var ue=ae[oe+0][ie][ce],fe=ae[oe+1][ie][ce];ae[oe+0][ie][ce]=(ue+fe)*Zt.SQRT2*.5,ae[oe+1][ie][ce]=(ue-fe)*Zt.SQRT2*.5}j[ie][0]=ae[oe+0][ie][0],j[ie][0]*=j[ie][0];for(var ce=he.BLKSIZE_s/2-1;ce>=0;--ce){var ke=ae[oe+0][ie][he.BLKSIZE_s/2-ce],Xe=ae[oe+0][ie][he.BLKSIZE_s/2+ce];j[ie][he.BLKSIZE_s/2-ce]=(ke*ke+Xe*Xe)*.5}}function Be(D,P,Y,Q){var ie=D.internal_flags;D.athaa_loudapprox==2&&Y<2&&(ie.loudness_sq[P][Y]=ie.loudness_sq_save[Y],ie.loudness_sq_save[Y]=g(Q,ie))}var Ae=[-865163e-23*2,-.00851586*2,-674764e-23*2,.0209036*2,-336639e-22*2,-.0438162*2,-154175e-22*2,.0931738*2,-552212e-22*2,-.313819*2];function qe(D,P,Y,Q,ie,j,ae,oe,ne,ce){for(var ue=or([2,576]),fe=D.internal_flags,ke=fe.channels_out,Xe=D.mode==e.JOINT_STEREO?4:ke,me=0;me<ke;me++){firbuf=P[me];for(var We=Y+576-350-y+192,de=0;de<576;de++){var Oe,Je;Oe=firbuf[We+de+10],Je=0;for(var we=0;we<(y-1)/2-1;we+=2)Oe+=Ae[we]*(firbuf[We+de+we]+firbuf[We+de+y-we]),Je+=Ae[we+1]*(firbuf[We+de+we+1]+firbuf[We+de+y-we-1]);ue[me][de]=Oe+Je}ie[Q][me].en.assign(fe.en[me]),ie[Q][me].thm.assign(fe.thm[me]),Xe>2&&(j[Q][me].en.assign(fe.en[me+2]),j[Q][me].thm.assign(fe.thm[me+2]))}for(var me=0;me<Xe;me++){var De=Ot(12),ve=Ot(12),Ke=[0,0,0,0],gt=ue[me&1],Ee=0,et=me==3?fe.nsPsy.attackthre_s:fe.nsPsy.attackthre,at=1;if(me==2)for(var de=0,we=576;we>0;++de,--we){var $t=ue[0][de],Ht=ue[1][de];ue[0][de]=$t+Ht,ue[1][de]=$t-Ht}for(var de=0;de<3;de++)ve[de]=fe.nsPsy.last_en_subshort[me][de+6],it(fe.nsPsy.last_en_subshort[me][de+4]>0),De[de]=ve[de]/fe.nsPsy.last_en_subshort[me][de+4],Ke[0]+=ve[de];for(var de=0;de<9;de++){for(var St=Ee+64,xt=1;Ee<St;Ee++)xt<Math.abs(gt[Ee])&&(xt=Math.abs(gt[Ee]));fe.nsPsy.last_en_subshort[me][de]=ve[de+3]=xt,Ke[1+de/3]+=xt,xt>ve[de+3-2]?(it(ve[de+3-2]>0),xt=xt/ve[de+3-2]):ve[de+3-2]>xt*10?xt=ve[de+3-2]/(xt*10):xt=0,De[de+3]=xt}for(var de=0;de<3;++de){var It=ve[de*3+3]+ve[de*3+4]+ve[de*3+5],jt=1;ve[de*3+5]*6<It&&(jt*=.5,ve[de*3+4]*6<It&&(jt*=.5)),oe[me][de]=jt}if(D.analysis){for(var kt=De[0],de=1;de<12;de++)kt<De[de]&&(kt=De[de]);fe.pinfo.ers[Q][me]=fe.pinfo.ers_save[me],fe.pinfo.ers_save[me]=kt}for(var de=0;de<12;de++)ne[me][de/3]==0&&De[de]>et&&(ne[me][de/3]=de%3+1);for(var de=1;de<4;de++){var Xt=Ke[de-1],Kt=Ke[de],Dt=Math.max(Xt,Kt);Dt<4e4&&Xt<1.7*Kt&&Kt<1.7*Xt&&(de==1&&ne[me][0]<=ne[me][de]&&(ne[me][0]=0),ne[me][de]=0)}ne[me][0]<=fe.nsPsy.lastAttacks[me]&&(ne[me][0]=0),(fe.nsPsy.lastAttacks[me]==3||ne[me][0]+ne[me][1]+ne[me][2]+ne[me][3]!=0)&&(at=0,ne[me][1]!=0&&ne[me][0]!=0&&(ne[me][1]=0),ne[me][2]!=0&&ne[me][1]!=0&&(ne[me][2]=0),ne[me][3]!=0&&ne[me][2]!=0&&(ne[me][3]=0)),me<2?ce[me]=at:at==0&&(ce[0]=ce[1]=0),ae[me]=fe.tot_ener[me]}}function ut(D,P,Y){if(Y==0)for(var Q=0;Q<D.npart_s;Q++)D.nb_s2[P][Q]=D.nb_s1[P][Q],D.nb_s1[P][Q]=0}function Ft(D,P){for(var Y=0;Y<D.npart_l;Y++)D.nb_2[P][Y]=D.nb_1[P][Y],D.nb_1[P][Y]=0}function B(D,P,Y,Q){var ie=U.length-1,j=0,ae=Y[j]+Y[j+1];if(ae>0){var oe=P[j];oe<P[j+1]&&(oe=P[j+1]),it(D.numlines_s[j]+D.numlines_s[j+1]-1>0),ae=20*(oe*2-ae)/(ae*(D.numlines_s[j]+D.numlines_s[j+1]-1));var ne=0|ae;ne>ie&&(ne=ie),Q[j]=ne}else Q[j]=0;for(j=1;j<D.npart_s-1;j++)if(ae=Y[j-1]+Y[j]+Y[j+1],it(j+1<D.npart_s),ae>0){var oe=P[j-1];oe<P[j]&&(oe=P[j]),oe<P[j+1]&&(oe=P[j+1]),it(D.numlines_s[j-1]+D.numlines_s[j]+D.numlines_s[j+1]-1>0),ae=20*(oe*3-ae)/(ae*(D.numlines_s[j-1]+D.numlines_s[j]+D.numlines_s[j+1]-1));var ne=0|ae;ne>ie&&(ne=ie),Q[j]=ne}else Q[j]=0;if(it(j==D.npart_s-1),ae=Y[j-1]+Y[j],ae>0){var oe=P[j-1];oe<P[j]&&(oe=P[j]),it(D.numlines_s[j-1]+D.numlines_s[j]-1>0),ae=20*(oe*2-ae)/(ae*(D.numlines_s[j-1]+D.numlines_s[j]-1));var ne=0|ae;ne>ie&&(ne=ie),Q[j]=ne}else Q[j]=0;it(j==D.npart_s-1)}function O(D,P,Y,Q,ie,j){var ae=D.internal_flags,oe=new float[he.CBANDS],ne=Ot(he.CBANDS),ce,ue,fe,ke=new int[he.CBANDS];for(fe=ue=0;fe<ae.npart_s;++fe){var Xe=0,me=0,We=ae.numlines_s[fe];for(ce=0;ce<We;++ce,++ue){var de=P[j][ue];Xe+=de,me<de&&(me=de)}Y[fe]=Xe,oe[fe]=me,ne[fe]=Xe/We,it(ne[fe]>=0)}for(it(fe==ae.npart_s);fe<he.CBANDS;++fe)oe[fe]=0,ne[fe]=0;for(B(ae,oe,ne,ke),ue=fe=0;fe<ae.npart_s;fe++){var Oe=ae.s3ind_s[fe][0],Je=ae.s3ind_s[fe][1],we,De,ve,Ke,gt;for(we=ke[Oe],De=1,Ke=ae.s3_ss[ue]*Y[Oe]*U[ke[Oe]],++ue,++Oe;Oe<=Je;)we+=ke[Oe],De+=1,ve=ae.s3_ss[ue]*Y[Oe]*U[ke[Oe]],Ke=G(Ke,ve,Oe-fe),++ue,++Oe;we=(1+2*we)/(2*De),gt=U[we]*.5,Ke*=gt,Q[fe]=Ke,ae.nb_s2[ie][fe]=ae.nb_s1[ie][fe],ae.nb_s1[ie][fe]=Ke,ve=oe[fe],ve*=ae.minval_s[fe],ve*=gt,Q[fe]>ve&&(Q[fe]=ve),ae.masking_lower>1&&(Q[fe]*=ae.masking_lower),Q[fe]>Y[fe]&&(Q[fe]=Y[fe]),ae.masking_lower<1&&(Q[fe]*=ae.masking_lower),it(Q[fe]>=0)}for(;fe<he.CBANDS;++fe)Y[fe]=0,Q[fe]=0}function Re(D,P,Y,Q,ie){var j=Ot(he.CBANDS),ae=Ot(he.CBANDS),oe=ua(he.CBANDS+2),ne;ee(D,P,Y,j,ae),_e(D,j,ae,oe);var ce=0;for(ne=0;ne<D.npart_l;ne++){var ue,fe,ke,Xe,me=D.s3ind[ne][0],We=D.s3ind[ne][1],de=0,Oe=0;for(de=oe[me],Oe+=1,fe=D.s3_ll[ce]*Y[me]*U[oe[me]],++ce,++me;me<=We;)de+=oe[me],Oe+=1,ue=D.s3_ll[ce]*Y[me]*U[oe[me]],Xe=G(fe,ue,me-ne),fe=Xe,++ce,++me;if(de=(1+2*de)/(2*Oe),ke=U[de]*.5,fe*=ke,D.blocktype_old[ie&1]==he.SHORT_TYPE){var Je=a*D.nb_1[ie][ne];Je>0?Q[ne]=Math.min(fe,Je):Q[ne]=Math.min(fe,Y[ne]*_)}else{var we=n*D.nb_2[ie][ne],De=a*D.nb_1[ie][ne],Je;we<=0&&(we=fe),De<=0&&(De=fe),D.blocktype_old[ie&1]==he.NORM_TYPE?Je=Math.min(De,we):Je=De,Q[ne]=Math.min(fe,Je)}D.nb_2[ie][ne]=D.nb_1[ie][ne],D.nb_1[ie][ne]=fe,ue=j[ne],ue*=D.minval_l[ne],ue*=ke,Q[ne]>ue&&(Q[ne]=ue),D.masking_lower>1&&(Q[ne]*=D.masking_lower),Q[ne]>Y[ne]&&(Q[ne]=Y[ne]),D.masking_lower<1&&(Q[ne]*=D.masking_lower),it(Q[ne]>=0)}for(;ne<he.CBANDS;++ne)Y[ne]=0,Q[ne]=0}function Ne(D,P){var Y=D.internal_flags;D.short_blocks==Ta.short_block_coupled&&!(P[0]!=0&&P[1]!=0)&&(P[0]=P[1]=0);for(var Q=0;Q<Y.channels_out;Q++)D.short_blocks==Ta.short_block_dispensed&&(P[Q]=1),D.short_blocks==Ta.short_block_forced&&(P[Q]=0)}function Ze(D,P,Y){for(var Q=D.internal_flags,ie=0;ie<Q.channels_out;ie++){var j=he.NORM_TYPE;P[ie]!=0?(it(Q.blocktype_old[ie]!=he.START_TYPE),Q.blocktype_old[ie]==he.SHORT_TYPE&&(j=he.STOP_TYPE)):(j=he.SHORT_TYPE,Q.blocktype_old[ie]==he.NORM_TYPE&&(Q.blocktype_old[ie]=he.START_TYPE),Q.blocktype_old[ie]==he.STOP_TYPE&&(Q.blocktype_old[ie]=he.SHORT_TYPE)),Y[ie]=Q.blocktype_old[ie],Q.blocktype_old[ie]=j}}function je(D,P,Y,Q,ie,j,ae){for(var oe=j*2,ne=j>0?Math.pow(10,ie):1,ce,ue,fe=0;fe<ae;++fe){var ke=D[2][fe],Xe=D[3][fe],me=P[0][fe],We=P[1][fe],de=P[2][fe],Oe=P[3][fe];if(me<=1.58*We&&We<=1.58*me){var Je=Y[fe]*Xe,we=Y[fe]*ke;ue=Math.max(de,Math.min(Oe,Je)),ce=Math.max(Oe,Math.min(de,we))}else ue=de,ce=Oe;if(j>0){var De,ve,Ke=Q[fe]*ne;if(De=Math.min(Math.max(me,Ke),Math.max(We,Ke)),de=Math.max(ue,Ke),Oe=Math.max(ce,Ke),ve=de+Oe,ve>0&&De*oe<ve){var gt=De*oe/ve;de*=gt,Oe*=gt}ue=Math.min(de,ue),ce=Math.min(Oe,ce)}ue>ke&&(ue=ke),ce>Xe&&(ce=Xe),P[2][fe]=ue,P[3][fe]=ce}}this.L3psycho_anal_vbr=function(D,P,Y,Q,ie,j,ae,oe,ne,ce){var ue=D.internal_flags,fe,ke,Xe=Ot(he.HBLKSIZE),me=or([3,he.HBLKSIZE_s]),We=or([2,he.BLKSIZE]),de=or([2,3,he.BLKSIZE_s]),Oe=or([4,he.CBANDS]),Je=or([4,he.CBANDS]),we=or([4,3]),De=.6,ve=[[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]],Ke=ua(2),gt=D.mode==e.JOINT_STEREO?4:ue.channels_out;qe(D,P,Y,Q,ie,j,ne,we,ve,Ke),Ne(D,Ke);{for(var Ee=0;Ee<gt;Ee++){var et=Ee&1;fe=We,Ie(D,P,Y,Ee,Q,Xe,fe,et),Be(D,Q,Ee,Xe),Ke[et]!=0?Re(ue,Xe,Oe[Ee],Je[Ee],Ee):Ft(ue,Ee)}Ke[0]+Ke[1]==2&&D.mode==e.JOINT_STEREO&&je(Oe,Je,ue.mld_cb_l,ue.ATH.cb_l,D.ATHlower*ue.ATH.adjust,D.msfix,ue.npart_l);for(var Ee=0;Ee<gt;Ee++){var et=Ee&1;Ke[et]!=0&&E(ue,Oe[Ee],Je[Ee],Ee)}}{for(var at=0;at<3;at++){for(var Ee=0;Ee<gt;++Ee){var et=Ee&1;Ke[et]!=0?ut(ue,Ee,at):(ke=de,ze(D,P,Y,Ee,at,me,ke,et),O(D,me,Oe[Ee],Je[Ee],Ee,at))}Ke[0]+Ke[1]==0&&D.mode==e.JOINT_STEREO&&je(Oe,Je,ue.mld_cb_s,ue.ATH.cb_s,D.ATHlower*ue.ATH.adjust,D.msfix,ue.npart_s);for(var Ee=0;Ee<gt;++Ee){var et=Ee&1;Ke[et]==0&&F(ue,Oe[Ee],Je[Ee],Ee,at)}}for(var Ee=0;Ee<gt;Ee++){var et=Ee&1;if(Ke[et]==0)for(var $t=0;$t<he.SBMAX_s;$t++){for(var Ht=Ot(3),at=0;at<3;at++){var St=ue.thm[Ee].s[$t][at];if(St*=f,ve[Ee][at]>=2||ve[Ee][at+1]==1){var xt=at!=0?at-1:2,It=k(ue.thm[Ee].s[$t][xt],St,p*De);St=Math.min(St,It)}else if(ve[Ee][at]==1){var xt=at!=0?at-1:2,It=k(ue.thm[Ee].s[$t][xt],St,_*De);St=Math.min(St,It)}else if(at!=0&&ve[Ee][at-1]==3||at==0&&ue.nsPsy.lastAttacks[Ee]==3){var xt=at!=2?at+1:0,It=k(ue.thm[Ee].s[$t][xt],St,_*De);St=Math.min(St,It)}St*=we[Ee][at],Ht[at]=St}for(var at=0;at<3;at++)ue.thm[Ee].s[$t][at]=Ht[at]}}}for(var Ee=0;Ee<gt;Ee++)ue.nsPsy.lastAttacks[Ee]=ve[Ee][2];Ze(D,Ke,ce);for(var Ee=0;Ee<gt;Ee++){var jt,kt,Xt,Kt;Ee>1?(jt=oe,kt=-2,Xt=he.NORM_TYPE,(ce[0]==he.SHORT_TYPE||ce[1]==he.SHORT_TYPE)&&(Xt=he.SHORT_TYPE),Kt=j[Q][Ee-2]):(jt=ae,kt=0,Xt=ce[Ee],Kt=ie[Q][Ee]),Xt==he.SHORT_TYPE?jt[kt+Ee]=te(Kt,ue.masking_lower):jt[kt+Ee]=Z(Kt,ue.masking_lower),D.analysis&&(ue.pinfo.pe[Q][Ee]=jt[kt+Ee])}return 0};function Pe(D,P){var Y=D,Q;return Y>=0?Q=-Y*27:Q=Y*P,Q<=-72?0:Math.exp(Q*I)}function Ce(D){var P=0,Y=0;{var Q=0,ie,j;for(Q=0;Pe(Q,D)>1e-20;Q-=1);for(ie=Q,j=0;Math.abs(j-ie)>1e-12;)Q=(j+ie)/2,Pe(Q,D)>0?j=Q:ie=Q;P=ie}{var Q=0,ie,j;for(Q=0;Pe(Q,D)>1e-20;Q+=1);for(ie=0,j=Q;Math.abs(j-ie)>1e-12;)Q=(j+ie)/2,Pe(Q,D)>0?ie=Q:j=Q;Y=j}{var ae=0,oe=1e3,ne;for(ne=0;ne<=oe;++ne){var Q=P+ne*(Y-P)/oe,ce=Pe(Q,D);ae+=ce}{var ue=(oe+1)/(ae*(Y-P));return ue}}}function Ve(D){var P,Y,Q,ie;return P=D,P>=0?P*=3:P*=1.5,P>=.5&&P<=2.5?(ie=P-.5,Y=8*(ie*ie-2*ie)):Y=0,P+=.474,Q=15.811389+7.5*P-17.5*Math.sqrt(1+P*P),Q<=-60?0:(P=Math.exp((Y+Q)*I),P/=.6609193,P)}function Le(D){return D<0&&(D=0),D=D*.001,13*Math.atan(.76*D)+3.5*Math.atan(D*D/(7.5*7.5))}function Te(D,P,Y,Q,ie,j,ae,oe,ne,ce,ue,fe){var ke=Ot(he.CBANDS+1),Xe=oe/(fe>15?2*576:384),me=ua(he.HBLKSIZE),We;oe/=ne;var de=0,Oe=0;for(We=0;We<he.CBANDS;We++){var Je,we;for(Je=Le(oe*de),ke[We]=oe*de,we=de;Le(oe*we)-Je<o&&we<=ne/2;we++);for(D[We]=we-de,Oe=We+1;de<we;)it(de<he.HBLKSIZE),me[de++]=We;if(de>ne/2){de=ne/2,++We;break}}it(We<he.CBANDS),ke[We]=oe*de;for(var De=0;De<fe;De++){var ve,Ke,gt,Ee,et;gt=ce[De],Ee=ce[De+1],ve=0|Math.floor(.5+ue*(gt-.5)),ve<0&&(ve=0),Ke=0|Math.floor(.5+ue*(Ee-.5)),Ke>ne/2&&(Ke=ne/2),Y[De]=(me[ve]+me[Ke])/2,P[De]=me[Ke];var at=Xe*Ee;ae[De]=(at-ke[P[De]])/(ke[P[De]+1]-ke[P[De]]),ae[De]<0?ae[De]=0:ae[De]>1&&(ae[De]=1),et=Le(oe*ce[De]*ue),et=Math.min(et,15.5)/15.5,j[De]=Math.pow(10,1.25*(1-Math.cos(Math.PI*et))-2.5)}de=0;for(var $t=0;$t<Oe;$t++){var Ht=D[$t],Je,St;Je=Le(oe*de),St=Le(oe*(de+Ht-1)),Q[$t]=.5*(Je+St),Je=Le(oe*(de-.5)),St=Le(oe*(de+Ht-.5)),ie[$t]=St-Je,de+=Ht}return Oe}function lt(D,P,Y,Q,ie,j){var ae=or([he.CBANDS,he.CBANDS]),oe,ne=0;if(j)for(var ce=0;ce<P;ce++)for(oe=0;oe<P;oe++){var ue=Ve(Y[ce]-Y[oe])*Q[oe];ae[ce][oe]=ue*ie[ce]}else for(oe=0;oe<P;oe++)for(var fe=15+Math.min(21/Y[oe],12),ke=Ce(fe),ce=0;ce<P;ce++){var ue=ke*Pe(Y[ce]-Y[oe],fe)*Q[oe];ae[ce][oe]=ue*ie[ce]}for(var ce=0;ce<P;ce++){for(oe=0;oe<P&&!(ae[ce][oe]>0);oe++);for(D[ce][0]=oe,oe=P-1;oe>0&&!(ae[ce][oe]>0);oe--);D[ce][1]=oe,ne+=D[ce][1]-D[ce][0]+1}for(var Xe=Ot(ne),me=0,ce=0;ce<P;ce++)for(oe=D[ce][0];oe<=D[ce][1];oe++)Xe[me++]=ae[ce][oe];return Xe}function wt(D){var P=Le(D);return P=Math.min(P,15.5)/15.5,Math.pow(10,1.25*(1-Math.cos(Math.PI*P))-2.5)}this.psymodel_init=function(D){var P=D.internal_flags,Y,Q=!0,ie=13,j=24,ae=0,oe=0,ne=-8.25,ce=-4.5,ue=Ot(he.CBANDS),fe=Ot(he.CBANDS),ke=Ot(he.CBANDS),Xe=D.out_samplerate;switch(D.experimentalZ){default:case 0:Q=!0;break;case 1:Q=!(D.VBR==ka.vbr_mtrh||D.VBR==ka.vbr_mt);break;case 2:Q=!1;break;case 3:ie=8,ae=-1.75,oe=-.0125,ne=-8.25,ce=-2.25;break}for(P.ms_ener_ratio_old=.25,P.blocktype_old[0]=P.blocktype_old[1]=he.NORM_TYPE,Y=0;Y<4;++Y){for(var de=0;de<he.CBANDS;++de)P.nb_1[Y][de]=1e20,P.nb_2[Y][de]=1e20,P.nb_s1[Y][de]=P.nb_s2[Y][de]=1;for(var me=0;me<he.SBMAX_l;me++)P.en[Y].l[me]=1e20,P.thm[Y].l[me]=1e20;for(var de=0;de<3;++de){for(var me=0;me<he.SBMAX_s;me++)P.en[Y].s[me][de]=1e20,P.thm[Y].s[me][de]=1e20;P.nsPsy.lastAttacks[Y]=0}for(var de=0;de<9;de++)P.nsPsy.last_en_subshort[Y][de]=10}for(P.loudness_sq_save[0]=P.loudness_sq_save[1]=0,P.npart_l=Te(P.numlines_l,P.bo_l,P.bm_l,ue,fe,P.mld_l,P.PSY.bo_l_weight,Xe,he.BLKSIZE,P.scalefac_band.l,he.BLKSIZE/(2*576),he.SBMAX_l),it(P.npart_l<he.CBANDS),Y=0;Y<P.npart_l;Y++){var We=ae;ue[Y]>=ie&&(We=oe*(ue[Y]-ie)/(j-ie)+ae*(j-ue[Y])/(j-ie)),ke[Y]=Math.pow(10,We/10),P.numlines_l[Y]>0?P.rnumlines_l[Y]=1/P.numlines_l[Y]:P.rnumlines_l[Y]=0}P.s3_ll=lt(P.s3ind,P.npart_l,ue,fe,ke,Q);var de=0;for(Y=0;Y<P.npart_l;Y++){var Oe;Oe=M0.MAX_VALUE;for(var Je=0;Je<P.numlines_l[Y];Je++,de++){var we=Xe*de/(1e3*he.BLKSIZE),De;De=this.ATHformula(we*1e3,D)-20,De=Math.pow(10,.1*De),De*=P.numlines_l[Y],Oe>De&&(Oe=De)}P.ATH.cb_l[Y]=Oe,Oe=-20+ue[Y]*20/10,Oe>6&&(Oe=100),Oe<-15&&(Oe=-15),Oe-=8,P.minval_l[Y]=Math.pow(10,Oe/10)*P.numlines_l[Y]}for(P.npart_s=Te(P.numlines_s,P.bo_s,P.bm_s,ue,fe,P.mld_s,P.PSY.bo_s_weight,Xe,he.BLKSIZE_s,P.scalefac_band.s,he.BLKSIZE_s/384,he.SBMAX_s),it(P.npart_s<he.CBANDS),de=0,Y=0;Y<P.npart_s;Y++){var Oe,We=ne;ue[Y]>=ie&&(We=ce*(ue[Y]-ie)/(j-ie)+ne*(j-ue[Y])/(j-ie)),ke[Y]=Math.pow(10,We/10),Oe=M0.MAX_VALUE;for(var Je=0;Je<P.numlines_s[Y];Je++,de++){var we=Xe*de/(1e3*he.BLKSIZE_s),De;De=this.ATHformula(we*1e3,D)-20,De=Math.pow(10,.1*De),De*=P.numlines_s[Y],Oe>De&&(Oe=De)}P.ATH.cb_s[Y]=Oe,Oe=-7+ue[Y]*7/12,ue[Y]>12&&(Oe*=1+Math.log(1+Oe)*3.1),ue[Y]<12&&(Oe*=1+Math.log(1-Oe)*2.3),Oe<-15&&(Oe=-15),Oe-=8,P.minval_s[Y]=Math.pow(10,Oe/10)*P.numlines_s[Y]}P.s3_ss=lt(P.s3ind_s,P.npart_s,ue,fe,ke,Q),q(),t.init_fft(P),P.decay=Math.exp(-1*r/(c*Xe/192));{var ve;ve=S,D.exp_nspsytune&2&&(ve=1),Math.abs(D.msfix)>0&&(ve=D.msfix),D.msfix=ve;for(var Ke=0;Ke<P.npart_l;Ke++)P.s3ind[Ke][1]>P.npart_l-1&&(P.s3ind[Ke][1]=P.npart_l-1)}var gt=576*P.mode_gr/Xe;if(P.ATH.decay=Math.pow(10,-12/10*gt),P.ATH.adjust=.01,P.ATH.adjustLimit=1,it(P.bo_l[he.SBMAX_l-1]<=P.npart_l),it(P.bo_s[he.SBMAX_s-1]<=P.npart_s),D.ATHtype!=-1){var we,Ee=D.out_samplerate/he.BLKSIZE,et=0;for(we=0,Y=0;Y<he.BLKSIZE/2;++Y)we+=Ee,P.ATH.eql_w[Y]=1/Math.pow(10,this.ATHformula(we,D)/10),et+=P.ATH.eql_w[Y];for(et=1/et,Y=he.BLKSIZE/2;--Y>=0;)P.ATH.eql_w[Y]*=et}{for(var Ke=de=0;Ke<P.npart_s;++Ke)for(Y=0;Y<P.numlines_s[Ke];++Y)++de;for(var Ke=de=0;Ke<P.npart_l;++Ke)for(Y=0;Y<P.numlines_l[Ke];++Y)++de}for(de=0,Y=0;Y<P.npart_l;Y++){var we=Xe*(de+P.numlines_l[Y]/2)/(1*he.BLKSIZE);P.mld_cb_l[Y]=wt(we),de+=P.numlines_l[Y]}for(;Y<he.CBANDS;++Y)P.mld_cb_l[Y]=1;for(de=0,Y=0;Y<P.npart_s;Y++){var we=Xe*(de+P.numlines_s[Y]/2)/(1*he.BLKSIZE_s);P.mld_cb_s[Y]=wt(we),de+=P.numlines_s[Y]}for(;Y<he.CBANDS;++Y)P.mld_cb_s[Y]=1;return 0};function st(D,P){D<-.3&&(D=3410),D/=1e3,D=Math.max(.1,D);var Y=3.64*Math.pow(D,-.8)-6.8*Math.exp(-.6*Math.pow(D-3.4,2))+6*Math.exp(-.15*Math.pow(D-8.7,2))+(.6+.04*P)*.001*Math.pow(D,4);return Y}this.ATHformula=function(D,P){var Y;switch(P.ATHtype){case 0:Y=st(D,9);break;case 1:Y=st(D,-1);break;case 2:Y=st(D,0);break;case 3:Y=st(D,1)+6;break;case 4:Y=st(D,P.ATHcurve);break;default:Y=st(D,0);break}return Y}}var em=J_,tm=un;function rm(){this.class_id=0,this.num_samples=0,this.num_channels=0,this.in_samplerate=0,this.out_samplerate=0,this.scale=0,this.scale_left=0,this.scale_right=0,this.analysis=!1,this.bWriteVbrTag=!1,this.decode_only=!1,this.quality=0,this.mode=tm.STEREO,this.force_ms=!1,this.free_format=!1,this.findReplayGain=!1,this.decode_on_the_fly=!1,this.write_id3tag_automatic=!1,this.brate=0,this.compression_ratio=0,this.copyright=0,this.original=0,this.extension=0,this.emphasis=0,this.error_protection=0,this.strict_ISO=!1,this.disable_reservoir=!1,this.quant_comp=0,this.quant_comp_short=0,this.experimentalY=!1,this.experimentalZ=0,this.exp_nspsytune=0,this.preset=0,this.VBR=null,this.VBR_q_frac=0,this.VBR_q=0,this.VBR_mean_bitrate_kbps=0,this.VBR_min_bitrate_kbps=0,this.VBR_max_bitrate_kbps=0,this.VBR_hard_min=0,this.lowpassfreq=0,this.highpassfreq=0,this.lowpasswidth=0,this.highpasswidth=0,this.maskingadjust=0,this.maskingadjust_short=0,this.ATHonly=!1,this.ATHshort=!1,this.noATH=!1,this.ATHtype=0,this.ATHcurve=0,this.ATHlower=0,this.athaa_type=0,this.athaa_loudapprox=0,this.athaa_sensitivity=0,this.short_blocks=null,this.useTemporal=!1,this.interChRatio=0,this.msfix=0,this.tune=!1,this.tune_value_a=0,this.version=0,this.encoder_delay=0,this.encoder_padding=0,this.framesize=0,this.frameNum=0,this.lame_allocated_gfp=0,this.internal_flags=null}var am=rm,nm=Gt(),dh={};dh.SFBMAX=nm.SBMAX_s*3;var ei=dh,ph=Et,im=ph.new_float,la=ph.new_int,co=ei;function sm(){this.xr=im(576),this.l3_enc=la(576),this.scalefac=la(co.SFBMAX),this.xrpow_max=0,this.part2_3_length=0,this.big_values=0,this.count1=0,this.global_gain=0,this.scalefac_compress=0,this.block_type=0,this.mixed_block_flag=0,this.table_select=la(3),this.subblock_gain=la(4),this.region0_count=0,this.region1_count=0,this.preflag=0,this.scalefac_scale=0,this.count1table_select=0,this.part2_length=0,this.sfb_lmax=0,this.sfb_smin=0,this.psy_lmax=0,this.sfbmax=0,this.psymax=0,this.sfbdivide=0,this.width=la(co.SFBMAX),this.window=la(co.SFBMAX),this.count1bits=0,this.sfb_partition_table=null,this.slen=la(4),this.max_nonzero_coeff=0;var e=this;function t(a){return new Int32Array(a)}function r(a){return new Float32Array(a)}this.assign=function(a){e.xr=r(a.xr),e.l3_enc=t(a.l3_enc),e.scalefac=t(a.scalefac),e.xrpow_max=a.xrpow_max,e.part2_3_length=a.part2_3_length,e.big_values=a.big_values,e.count1=a.count1,e.global_gain=a.global_gain,e.scalefac_compress=a.scalefac_compress,e.block_type=a.block_type,e.mixed_block_flag=a.mixed_block_flag,e.table_select=t(a.table_select),e.subblock_gain=t(a.subblock_gain),e.region0_count=a.region0_count,e.region1_count=a.region1_count,e.preflag=a.preflag,e.scalefac_scale=a.scalefac_scale,e.count1table_select=a.count1table_select,e.part2_length=a.part2_length,e.sfb_lmax=a.sfb_lmax,e.sfb_smin=a.sfb_smin,e.psy_lmax=a.psy_lmax,e.sfbmax=a.sfbmax,e.psymax=a.psymax,e.sfbdivide=a.sfbdivide,e.width=t(a.width),e.window=t(a.window),e.count1bits=a.count1bits,e.sfb_partition_table=a.sfb_partition_table.slice(0),e.slen=t(a.slen),e.max_nonzero_coeff=a.max_nonzero_coeff}}var $o=sm,om=Et,C0=om.new_int,um=$o;function lm(){this.tt=[[null,null],[null,null]],this.main_data_begin=0,this.private_bits=0,this.resvDrain_pre=0,this.resvDrain_post=0,this.scfsi=[C0(4),C0(4)];for(var e=0;e<2;e++)for(var t=0;t<2;t++)this.tt[e][t]=new um}var dm=lm,fh=Et,Xn=fh.System,Kn=fh.new_int,Yn=Gt();function pm(e,t,r,a){this.l=Kn(1+Yn.SBMAX_l),this.s=Kn(1+Yn.SBMAX_s),this.psfb21=Kn(1+Yn.PSFB21),this.psfb12=Kn(1+Yn.PSFB12);var n=this.l,i=this.s;arguments.length==4&&(this.arrL=arguments[0],this.arrS=arguments[1],this.arr21=arguments[2],this.arr12=arguments[3],Xn.arraycopy(this.arrL,0,n,0,Math.min(this.arrL.length,this.l.length)),Xn.arraycopy(this.arrS,0,i,0,Math.min(this.arrS.length,this.s.length)),Xn.arraycopy(this.arr21,0,this.psfb21,0,Math.min(this.arr21.length,this.psfb21.length)),Xn.arraycopy(this.arr12,0,this.psfb12,0,Math.min(this.arr12.length,this.psfb12.length)))}var ch=pm,xo=Et,ho=xo.new_float,fm=xo.new_float_n,cm=xo.new_int,z0=Gt();function hm(){this.last_en_subshort=fm([4,9]),this.lastAttacks=cm(4),this.pefirbuf=ho(19),this.longfact=ho(z0.SBMAX_l),this.shortfact=ho(z0.SBMAX_s),this.attackthre=0,this.attackthre_s=0}var _m=hm;function mm(){this.sum=0,this.seen=0,this.want=0,this.pos=0,this.size=0,this.bag=null,this.nVbrNumFrames=0,this.nBytesWritten=0,this.TotalFrameSize=0}var gm=mm,Aa=Et,bm=Aa.new_byte,ym=Aa.new_double,ur=Aa.new_float,da=Aa.new_float_n,br=Aa.new_int,Zn=Aa.new_int_n,wm=dm,vm=ch,$m=_m,xm=gm,O0=uh(),Bt=Gt(),Sm=ei;Cr.MFSIZE=3*1152+Bt.ENCDELAY-Bt.MDCTDELAY;Cr.MAX_HEADER_BUF=256;Cr.MAX_BITS_PER_CHANNEL=4095;Cr.MAX_BITS_PER_GRANULE=7680;Cr.BPC=320;function Cr(){var e=40;this.Class_ID=0,this.lame_encode_frame_init=0,this.iteration_init_init=0,this.fill_buffer_resample_init=0,this.mfbuf=da([2,Cr.MFSIZE]),this.mode_gr=0,this.channels_in=0,this.channels_out=0,this.resample_ratio=0,this.mf_samples_to_encode=0,this.mf_size=0,this.VBR_min_bitrate=0,this.VBR_max_bitrate=0,this.bitrate_index=0,this.samplerate_index=0,this.mode_ext=0,this.lowpass1=0,this.lowpass2=0,this.highpass1=0,this.highpass2=0,this.noise_shaping=0,this.noise_shaping_amp=0,this.substep_shaping=0,this.psymodel=0,this.noise_shaping_stop=0,this.subblock_gain=0,this.use_best_huffman=0,this.full_outer_loop=0,this.l3_side=new wm,this.ms_ratio=ur(2),this.padding=0,this.frac_SpF=0,this.slot_lag=0,this.tag_spec=null,this.nMusicCRC=0,this.OldValue=br(2),this.CurrentStep=br(2),this.masking_lower=0,this.bv_scf=br(576),this.pseudohalf=br(Sm.SFBMAX),this.sfb21_extra=!1,this.inbuf_old=new Array(2),this.blackfilt=new Array(2*Cr.BPC+1),this.itime=ym(2),this.sideinfo_len=0,this.sb_sample=da([2,2,18,Bt.SBLIMIT]),this.amp_filter=ur(32);function t(){this.write_timing=0,this.ptr=0,this.buf=bm(e)}this.header=new Array(Cr.MAX_HEADER_BUF),this.h_ptr=0,this.w_ptr=0,this.ancillary_flag=0,this.ResvSize=0,this.ResvMax=0,this.scalefac_band=new vm,this.minval_l=ur(Bt.CBANDS),this.minval_s=ur(Bt.CBANDS),this.nb_1=da([4,Bt.CBANDS]),this.nb_2=da([4,Bt.CBANDS]),this.nb_s1=da([4,Bt.CBANDS]),this.nb_s2=da([4,Bt.CBANDS]),this.s3_ss=null,this.s3_ll=null,this.decay=0,this.thm=new Array(4),this.en=new Array(4),this.tot_ener=ur(4),this.loudness_sq=da([2,2]),this.loudness_sq_save=ur(2),this.mld_l=ur(Bt.SBMAX_l),this.mld_s=ur(Bt.SBMAX_s),this.bm_l=br(Bt.SBMAX_l),this.bo_l=br(Bt.SBMAX_l),this.bm_s=br(Bt.SBMAX_s),this.bo_s=br(Bt.SBMAX_s),this.npart_l=0,this.npart_s=0,this.s3ind=Zn([Bt.CBANDS,2]),this.s3ind_s=Zn([Bt.CBANDS,2]),this.numlines_s=br(Bt.CBANDS),this.numlines_l=br(Bt.CBANDS),this.rnumlines_l=ur(Bt.CBANDS),this.mld_cb_l=ur(Bt.CBANDS),this.mld_cb_s=ur(Bt.CBANDS),this.numlines_s_num1=0,this.numlines_l_num1=0,this.pe=ur(4),this.ms_ratio_s_old=0,this.ms_ratio_l_old=0,this.ms_ener_ratio_old=0,this.blocktype_old=br(2),this.nsPsy=new $m,this.VBR_seek_table=new xm,this.ATH=null,this.PSY=null,this.nogap_total=0,this.nogap_current=0,this.decode_on_the_fly=!0,this.findReplayGain=!0,this.findPeakSample=!0,this.PeakSample=0,this.RadioGain=0,this.AudiophileGain=0,this.rgdata=null,this.noclipGainChange=0,this.noclipScale=0,this.bitrate_stereoMode_Hist=Zn([16,5]),this.bitrate_blockType_Hist=Zn([16,6]),this.pinfo=null,this.hip=null,this.in_buffer_nsamples=0,this.in_buffer_0=null,this.in_buffer_1=null,this.iteration_loop=null;for(var r=0;r<this.en.length;r++)this.en[r]=new O0;for(var r=0;r<this.thm.length;r++)this.thm[r]=new O0;for(var r=0;r<this.header.length;r++)this.header[r]=new t}var ti=Cr,km=Et,pa=km.new_float,fa=Gt();function Tm(){this.useAdjust=0,this.aaSensitivityP=0,this.adjust=0,this.adjustLimit=0,this.decay=0,this.floor=0,this.l=pa(fa.SBMAX_l),this.s=pa(fa.SBMAX_s),this.psfb21=pa(fa.PSFB21),this.psfb12=pa(fa.PSFB12),this.cb_l=pa(fa.CBANDS),this.cb_s=pa(fa.CBANDS),this.eql_w=pa(fa.BLKSIZE/2)}var Em=Tm,hh=Et,Qt=hh.System,N0=hh.Arrays;Rt.STEPS_per_dB=100;Rt.MAX_dB=120;Rt.GAIN_NOT_ENOUGH_SAMPLES=-24601;Rt.GAIN_ANALYSIS_ERROR=0;Rt.GAIN_ANALYSIS_OK=1;Rt.INIT_GAIN_ANALYSIS_ERROR=0;Rt.INIT_GAIN_ANALYSIS_OK=1;Rt.YULE_ORDER=10;Rt.MAX_ORDER=Rt.YULE_ORDER;Rt.MAX_SAMP_FREQ=48e3;Rt.RMS_WINDOW_TIME_NUMERATOR=1;Rt.RMS_WINDOW_TIME_DENOMINATOR=20;Rt.MAX_SAMPLES_PER_WINDOW=Rt.MAX_SAMP_FREQ*Rt.RMS_WINDOW_TIME_NUMERATOR/Rt.RMS_WINDOW_TIME_DENOMINATOR+1;function Rt(){var e=64.82,t=.95,r=Rt.RMS_WINDOW_TIME_NUMERATOR,a=Rt.RMS_WINDOW_TIME_DENOMINATOR,n=[[.038575994352,-3.84664617118067,-.02160367184185,7.81501653005538,-.00123395316851,-11.34170355132042,-9291677959e-14,13.05504219327545,-.01655260341619,-12.28759895145294,.02161526843274,9.4829380631979,-.02074045215285,-5.87257861775999,.00594298065125,2.75465861874613,.00306428023191,-.86984376593551,.00012025322027,.13919314567432,.00288463683916],[.0541865640643,-3.47845948550071,-.02911007808948,6.36317777566148,-.00848709379851,-8.54751527471874,-.00851165645469,9.4769360780128,-.00834990904936,-8.81498681370155,.02245293253339,6.85401540936998,-.02596338512915,-4.39470996079559,.01624864962975,2.19611684890774,-.00240879051584,-.75104302451432,.00674613682247,.13149317958808,-.00187763777362],[.15457299681924,-2.37898834973084,-.09331049056315,2.84868151156327,-.06247880153653,-2.64577170229825,.02163541888798,2.23697657451713,-.05588393329856,-1.67148153367602,.04781476674921,1.00595954808547,.00222312597743,-.45953458054983,.03174092540049,.16378164858596,-.01390589421898,-.05032077717131,.00651420667831,.0234789740702,-.00881362733839],[.30296907319327,-1.61273165137247,-.22613988682123,1.0797749225997,-.08587323730772,-.2565625775407,.03282930172664,-.1627671912044,-.00915702933434,-.22638893773906,-.02364141202522,.39120800788284,-.00584456039913,-.22138138954925,.06276101321749,.04500235387352,-828086748e-14,.02005851806501,.00205861885564,.00302439095741,-.02950134983287],[.33642304856132,-1.49858979367799,-.2557224142557,.87350271418188,-.11828570177555,.12205022308084,.11921148675203,-.80774944671438,-.07834489609479,.47854794562326,-.0046997791438,-.12453458140019,-.0058950022444,-.04067510197014,.05724228140351,.08333755284107,.00832043980773,-.04237348025746,-.0163538138454,.02977207319925,-.0176017656815],[.4491525660845,-.62820619233671,-.14351757464547,.29661783706366,-.22784394429749,-.372563729424,-.01419140100551,.00213767857124,.04078262797139,-.42029820170918,-.12398163381748,.22199650564824,.04097565135648,.00613424350682,.10478503600251,.06747620744683,-.01863887810927,.05784820375801,-.03193428438915,.03222754072173,.00541907748707],[.56619470757641,-1.04800335126349,-.75464456939302,.29156311971249,.1624213774223,-.26806001042947,.16744243493672,.00819999645858,-.18901604199609,.45054734505008,.3093178284183,-.33032403314006,-.27562961986224,.0673936833311,.00647310677246,-.04784254229033,.08647503780351,.01639907836189,-.0378898455484,.01807364323573,-.00588215443421],[.58100494960553,-.51035327095184,-.53174909058578,-.31863563325245,-.14289799034253,-.20256413484477,.17520704835522,.1472815413433,.02377945217615,.38952639978999,.15558449135573,-.23313271880868,-.25344790059353,-.05246019024463,.01628462406333,-.02505961724053,.06920467763959,.02442357316099,-.03721611395801,.01818801111503,-.00749618797172],[.53648789255105,-.2504987195602,-.42163034350696,-.43193942311114,-.00275953611929,-.03424681017675,.04267842219415,-.04678328784242,-.10214864179676,.26408300200955,.14590772289388,.15113130533216,-.02459864859345,-.17556493366449,-.11202315195388,-.18823009262115,-.04060034127,.05477720428674,.0478866554818,.0470440968812,-.02217936801134]],i=[[.98621192462708,-1.97223372919527,-1.97242384925416,.97261396931306,.98621192462708],[.98500175787242,-1.96977855582618,-1.97000351574484,.9702284756635,.98500175787242],[.97938932735214,-1.95835380975398,-1.95877865470428,.95920349965459,.97938932735214],[.97531843204928,-1.95002759149878,-1.95063686409857,.95124613669835,.97531843204928],[.97316523498161,-1.94561023566527,-1.94633046996323,.94705070426118,.97316523498161],[.96454515552826,-1.92783286977036,-1.92909031105652,.93034775234268,.96454515552826],[.96009142950541,-1.91858953033784,-1.92018285901082,.92177618768381,.96009142950541],[.95856916599601,-1.9154210807478,-1.91713833199203,.91885558323625,.95856916599601],[.94597685600279,-1.88903307939452,-1.89195371200558,.89487434461664,.94597685600279]];function s(p,_,S,y,I,M){for(;I--!=0;)S[y]=1e-10+p[_+0]*M[0]-S[y-1]*M[1]+p[_-1]*M[2]-S[y-2]*M[3]+p[_-2]*M[4]-S[y-3]*M[5]+p[_-3]*M[6]-S[y-4]*M[7]+p[_-4]*M[8]-S[y-5]*M[9]+p[_-5]*M[10]-S[y-6]*M[11]+p[_-6]*M[12]-S[y-7]*M[13]+p[_-7]*M[14]-S[y-8]*M[15]+p[_-8]*M[16]-S[y-9]*M[17]+p[_-9]*M[18]-S[y-10]*M[19]+p[_-10]*M[20],++y,++_}function o(p,_,S,y,I,M){for(;I--!=0;)S[y]=p[_+0]*M[0]-S[y-1]*M[1]+p[_-1]*M[2]-S[y-2]*M[3]+p[_-2]*M[4],++y,++_}function l(p,_){for(var S=0;S<MAX_ORDER;S++)p.linprebuf[S]=p.lstepbuf[S]=p.loutbuf[S]=p.rinprebuf[S]=p.rstepbuf[S]=p.routbuf[S]=0;switch(0|_){case 48e3:p.reqindex=0;break;case 44100:p.reqindex=1;break;case 32e3:p.reqindex=2;break;case 24e3:p.reqindex=3;break;case 22050:p.reqindex=4;break;case 16e3:p.reqindex=5;break;case 12e3:p.reqindex=6;break;case 11025:p.reqindex=7;break;case 8e3:p.reqindex=8;break;default:return INIT_GAIN_ANALYSIS_ERROR}return p.sampleWindow=0|(_*r+a-1)/a,p.lsum=0,p.rsum=0,p.totsamp=0,N0.ill(p.A,0),INIT_GAIN_ANALYSIS_OK}this.InitGainAnalysis=function(p,_){return l(p,_)!=INIT_GAIN_ANALYSIS_OK?INIT_GAIN_ANALYSIS_ERROR:(p.linpre=MAX_ORDER,p.rinpre=MAX_ORDER,p.lstep=MAX_ORDER,p.rstep=MAX_ORDER,p.lout=MAX_ORDER,p.rout=MAX_ORDER,N0.fill(p.B,0),INIT_GAIN_ANALYSIS_OK)};function c(p){return p*p}this.AnalyzeSamples=function(p,_,S,y,I,M,g){var h,b,w,d,$,R,N;if(M==0)return GAIN_ANALYSIS_OK;switch(N=0,$=M,g){case 1:y=_,I=S;break;case 2:break;default:return GAIN_ANALYSIS_ERROR}for(M<MAX_ORDER?(Qt.arraycopy(_,S,p.linprebuf,MAX_ORDER,M),Qt.arraycopy(y,I,p.rinprebuf,MAX_ORDER,M)):(Qt.arraycopy(_,S,p.linprebuf,MAX_ORDER,MAX_ORDER),Qt.arraycopy(y,I,p.rinprebuf,MAX_ORDER,MAX_ORDER));$>0;){R=$>p.sampleWindow-p.totsamp?p.sampleWindow-p.totsamp:$,N<MAX_ORDER?(h=p.linpre+N,b=p.linprebuf,w=p.rinpre+N,d=p.rinprebuf,R>MAX_ORDER-N&&(R=MAX_ORDER-N)):(h=S+N,b=_,w=I+N,d=y),s(b,h,p.lstepbuf,p.lstep+p.totsamp,R,n[p.reqindex]),s(d,w,p.rstepbuf,p.rstep+p.totsamp,R,n[p.reqindex]),o(p.lstepbuf,p.lstep+p.totsamp,p.loutbuf,p.lout+p.totsamp,R,i[p.reqindex]),o(p.rstepbuf,p.rstep+p.totsamp,p.routbuf,p.rout+p.totsamp,R,i[p.reqindex]),h=p.lout+p.totsamp,b=p.loutbuf,w=p.rout+p.totsamp,d=p.routbuf;for(var U=R%8;U--!=0;)p.lsum+=c(b[h++]),p.rsum+=c(d[w++]);for(U=R/8;U--!=0;)p.lsum+=c(b[h+0])+c(b[h+1])+c(b[h+2])+c(b[h+3])+c(b[h+4])+c(b[h+5])+c(b[h+6])+c(b[h+7]),h+=8,p.rsum+=c(d[w+0])+c(d[w+1])+c(d[w+2])+c(d[w+3])+c(d[w+4])+c(d[w+5])+c(d[w+6])+c(d[w+7]),w+=8;if($-=R,N+=R,p.totsamp+=R,p.totsamp==p.sampleWindow){var q=Rt.STEPS_per_dB*10*Math.log10((p.lsum+p.rsum)/p.totsamp*.5+1e-37),W=q<=0?0:0|q;W>=p.A.length&&(W=p.A.length-1),p.A[W]++,p.lsum=p.rsum=0,Qt.arraycopy(p.loutbuf,p.totsamp,p.loutbuf,0,MAX_ORDER),Qt.arraycopy(p.routbuf,p.totsamp,p.routbuf,0,MAX_ORDER),Qt.arraycopy(p.lstepbuf,p.totsamp,p.lstepbuf,0,MAX_ORDER),Qt.arraycopy(p.rstepbuf,p.totsamp,p.rstepbuf,0,MAX_ORDER),p.totsamp=0}if(p.totsamp>p.sampleWindow)return GAIN_ANALYSIS_ERROR}return M<MAX_ORDER?(Qt.arraycopy(p.linprebuf,M,p.linprebuf,0,MAX_ORDER-M),Qt.arraycopy(p.rinprebuf,M,p.rinprebuf,0,MAX_ORDER-M),Qt.arraycopy(_,S,p.linprebuf,MAX_ORDER-M,M),Qt.arraycopy(y,I,p.rinprebuf,MAX_ORDER-M,M)):(Qt.arraycopy(_,S+M-MAX_ORDER,p.linprebuf,0,MAX_ORDER),Qt.arraycopy(y,I+M-MAX_ORDER,p.rinprebuf,0,MAX_ORDER)),GAIN_ANALYSIS_OK};function f(p,_){var S,y=0;for(S=0;S<_;S++)y+=p[S];if(y==0)return GAIN_NOT_ENOUGH_SAMPLES;var I=0|Math.ceil(y*(1-t));for(S=_;S-- >0&&!((I-=p[S])<=0););return e-S/Rt.STEPS_per_dB}this.GetTitleGain=function(p){for(var _=f(p.A,p.A.length),S=0;S<p.A.length;S++)p.B[S]+=p.A[S],p.A[S]=0;for(var S=0;S<MAX_ORDER;S++)p.linprebuf[S]=p.lstepbuf[S]=p.loutbuf[S]=p.rinprebuf[S]=p.rstepbuf[S]=p.routbuf[S]=0;return p.totsamp=0,p.lsum=p.rsum=0,_}}var _h=Rt,mh=Et,Ea=mh.new_float,D0=mh.new_int,Jt=_h;function Im(){this.linprebuf=Ea(Jt.MAX_ORDER*2),this.linpre=0,this.lstepbuf=Ea(Jt.MAX_SAMPLES_PER_WINDOW+Jt.MAX_ORDER),this.lstep=0,this.loutbuf=Ea(Jt.MAX_SAMPLES_PER_WINDOW+Jt.MAX_ORDER),this.lout=0,this.rinprebuf=Ea(Jt.MAX_ORDER*2),this.rinpre=0,this.rstepbuf=Ea(Jt.MAX_SAMPLES_PER_WINDOW+Jt.MAX_ORDER),this.rstep=0,this.routbuf=Ea(Jt.MAX_SAMPLES_PER_WINDOW+Jt.MAX_ORDER),this.rout=0,this.sampleWindow=0,this.totsamp=0,this.lsum=0,this.rsum=0,this.freqindex=0,this.first=0,this.A=D0(0|Jt.STEPS_per_dB*Jt.MAX_dB),this.B=D0(0|Jt.STEPS_per_dB*Jt.MAX_dB)}var Am=Im;function Bm(e){this.bits=e}var gh=Bm,So=Et,P0=So.new_float,Rm=So.new_int,V0=So.assert,Mm=gh,L0=Gt(),Cm=ei,zm=ti;function Om(e){var t=e;this.quantize=t,this.iteration_loop=function(r,a,n,i){var s=r.internal_flags,o=P0(Cm.SFBMAX),l=P0(576),c=Rm(2),f=0,p,_=s.l3_side,S=new Mm(f);this.quantize.rv.ResvFrameBegin(r,S),f=S.bits;for(var y=0;y<s.mode_gr;y++){p=this.quantize.qupvt.on_pe(r,a,c,f,y,y),s.mode_ext==L0.MPG_MD_MS_LR&&(this.quantize.ms_convert(s.l3_side,y),this.quantize.qupvt.reduce_side(c,n[y],f,p));for(var I=0;I<s.channels_out;I++){var M,g,h=_.tt[y][I];h.block_type!=L0.SHORT_TYPE?(M=0,g=s.PSY.mask_adjust-M):(M=0,g=s.PSY.mask_adjust_short-M),s.masking_lower=Math.pow(10,g*.1),this.quantize.init_outer_loop(s,h),this.quantize.init_xrpow(s,h,l)&&(this.quantize.qupvt.calc_xmin(r,i[y][I],h,o),this.quantize.outer_loop(r,h,o,l,I,c[I])),this.quantize.iteration_finish_one(s,y,I),V0(h.part2_3_length<=zm.MAX_BITS_PER_CHANNEL),V0(h.part2_3_length<=c[I])}}this.quantize.rv.ResvFrameEnd(s,f)}}var Nm=Om;function ct(e,t,r,a){this.xlen=e,this.linmax=t,this.table=r,this.hlen=a}var $e={};$e.t1HB=[1,1,1,0];$e.t2HB=[1,2,1,3,1,1,3,2,0];$e.t3HB=[3,2,1,1,1,1,3,2,0];$e.t5HB=[1,2,6,5,3,1,4,4,7,5,7,1,6,1,1,0];$e.t6HB=[7,3,5,1,6,2,3,2,5,4,4,1,3,3,2,0];$e.t7HB=[1,2,10,19,16,10,3,3,7,10,5,3,11,4,13,17,8,4,12,11,18,15,11,2,7,6,9,14,3,1,6,4,5,3,2,0];$e.t8HB=[3,4,6,18,12,5,5,1,2,16,9,3,7,3,5,14,7,3,19,17,15,13,10,4,13,5,8,11,5,1,12,4,4,1,1,0];$e.t9HB=[7,5,9,14,15,7,6,4,5,5,6,7,7,6,8,8,8,5,15,6,9,10,5,1,11,7,9,6,4,1,14,4,6,2,6,0];$e.t10HB=[1,2,10,23,35,30,12,17,3,3,8,12,18,21,12,7,11,9,15,21,32,40,19,6,14,13,22,34,46,23,18,7,20,19,33,47,27,22,9,3,31,22,41,26,21,20,5,3,14,13,10,11,16,6,5,1,9,8,7,8,4,4,2,0];$e.t11HB=[3,4,10,24,34,33,21,15,5,3,4,10,32,17,11,10,11,7,13,18,30,31,20,5,25,11,19,59,27,18,12,5,35,33,31,58,30,16,7,5,28,26,32,19,17,15,8,14,14,12,9,13,14,9,4,1,11,4,6,6,6,3,2,0];$e.t12HB=[9,6,16,33,41,39,38,26,7,5,6,9,23,16,26,11,17,7,11,14,21,30,10,7,17,10,15,12,18,28,14,5,32,13,22,19,18,16,9,5,40,17,31,29,17,13,4,2,27,12,11,15,10,7,4,1,27,12,8,12,6,3,1,0];$e.t13HB=[1,5,14,21,34,51,46,71,42,52,68,52,67,44,43,19,3,4,12,19,31,26,44,33,31,24,32,24,31,35,22,14,15,13,23,36,59,49,77,65,29,40,30,40,27,33,42,16,22,20,37,61,56,79,73,64,43,76,56,37,26,31,25,14,35,16,60,57,97,75,114,91,54,73,55,41,48,53,23,24,58,27,50,96,76,70,93,84,77,58,79,29,74,49,41,17,47,45,78,74,115,94,90,79,69,83,71,50,59,38,36,15,72,34,56,95,92,85,91,90,86,73,77,65,51,44,43,42,43,20,30,44,55,78,72,87,78,61,46,54,37,30,20,16,53,25,41,37,44,59,54,81,66,76,57,54,37,18,39,11,35,33,31,57,42,82,72,80,47,58,55,21,22,26,38,22,53,25,23,38,70,60,51,36,55,26,34,23,27,14,9,7,34,32,28,39,49,75,30,52,48,40,52,28,18,17,9,5,45,21,34,64,56,50,49,45,31,19,12,15,10,7,6,3,48,23,20,39,36,35,53,21,16,23,13,10,6,1,4,2,16,15,17,27,25,20,29,11,17,12,16,8,1,1,0,1];$e.t15HB=[7,12,18,53,47,76,124,108,89,123,108,119,107,81,122,63,13,5,16,27,46,36,61,51,42,70,52,83,65,41,59,36,19,17,15,24,41,34,59,48,40,64,50,78,62,80,56,33,29,28,25,43,39,63,55,93,76,59,93,72,54,75,50,29,52,22,42,40,67,57,95,79,72,57,89,69,49,66,46,27,77,37,35,66,58,52,91,74,62,48,79,63,90,62,40,38,125,32,60,56,50,92,78,65,55,87,71,51,73,51,70,30,109,53,49,94,88,75,66,122,91,73,56,42,64,44,21,25,90,43,41,77,73,63,56,92,77,66,47,67,48,53,36,20,71,34,67,60,58,49,88,76,67,106,71,54,38,39,23,15,109,53,51,47,90,82,58,57,48,72,57,41,23,27,62,9,86,42,40,37,70,64,52,43,70,55,42,25,29,18,11,11,118,68,30,55,50,46,74,65,49,39,24,16,22,13,14,7,91,44,39,38,34,63,52,45,31,52,28,19,14,8,9,3,123,60,58,53,47,43,32,22,37,24,17,12,15,10,2,1,71,37,34,30,28,20,17,26,21,16,10,6,8,6,2,0];$e.t16HB=[1,5,14,44,74,63,110,93,172,149,138,242,225,195,376,17,3,4,12,20,35,62,53,47,83,75,68,119,201,107,207,9,15,13,23,38,67,58,103,90,161,72,127,117,110,209,206,16,45,21,39,69,64,114,99,87,158,140,252,212,199,387,365,26,75,36,68,65,115,101,179,164,155,264,246,226,395,382,362,9,66,30,59,56,102,185,173,265,142,253,232,400,388,378,445,16,111,54,52,100,184,178,160,133,257,244,228,217,385,366,715,10,98,48,91,88,165,157,148,261,248,407,397,372,380,889,884,8,85,84,81,159,156,143,260,249,427,401,392,383,727,713,708,7,154,76,73,141,131,256,245,426,406,394,384,735,359,710,352,11,139,129,67,125,247,233,229,219,393,743,737,720,885,882,439,4,243,120,118,115,227,223,396,746,742,736,721,712,706,223,436,6,202,224,222,218,216,389,386,381,364,888,443,707,440,437,1728,4,747,211,210,208,370,379,734,723,714,1735,883,877,876,3459,865,2,377,369,102,187,726,722,358,711,709,866,1734,871,3458,870,434,0,12,10,7,11,10,17,11,9,13,12,10,7,5,3,1,3];$e.t24HB=[15,13,46,80,146,262,248,434,426,669,653,649,621,517,1032,88,14,12,21,38,71,130,122,216,209,198,327,345,319,297,279,42,47,22,41,74,68,128,120,221,207,194,182,340,315,295,541,18,81,39,75,70,134,125,116,220,204,190,178,325,311,293,271,16,147,72,69,135,127,118,112,210,200,188,352,323,306,285,540,14,263,66,129,126,119,114,214,202,192,180,341,317,301,281,262,12,249,123,121,117,113,215,206,195,185,347,330,308,291,272,520,10,435,115,111,109,211,203,196,187,353,332,313,298,283,531,381,17,427,212,208,205,201,193,186,177,169,320,303,286,268,514,377,16,335,199,197,191,189,181,174,333,321,305,289,275,521,379,371,11,668,184,183,179,175,344,331,314,304,290,277,530,383,373,366,10,652,346,171,168,164,318,309,299,287,276,263,513,375,368,362,6,648,322,316,312,307,302,292,284,269,261,512,376,370,364,359,4,620,300,296,294,288,282,273,266,515,380,374,369,365,361,357,2,1033,280,278,274,267,264,259,382,378,372,367,363,360,358,356,0,43,20,19,17,15,13,11,9,7,6,4,7,5,3,1,3];$e.t32HB=[1,10,8,20,12,20,16,32,14,12,24,0,28,16,24,16];$e.t33HB=[15,28,26,48,22,40,36,64,14,24,20,32,12,16,8,0];$e.t1l=[1,4,3,5];$e.t2l=[1,4,7,4,5,7,6,7,8];$e.t3l=[2,3,7,4,4,7,6,7,8];$e.t5l=[1,4,7,8,4,5,8,9,7,8,9,10,8,8,9,10];$e.t6l=[3,4,6,8,4,4,6,7,5,6,7,8,7,7,8,9];$e.t7l=[1,4,7,9,9,10,4,6,8,9,9,10,7,7,9,10,10,11,8,9,10,11,11,11,8,9,10,11,11,12,9,10,11,12,12,12];$e.t8l=[2,4,7,9,9,10,4,4,6,10,10,10,7,6,8,10,10,11,9,10,10,11,11,12,9,9,10,11,12,12,10,10,11,11,13,13];$e.t9l=[3,4,6,7,9,10,4,5,6,7,8,10,5,6,7,8,9,10,7,7,8,9,9,10,8,8,9,9,10,11,9,9,10,10,11,11];$e.t10l=[1,4,7,9,10,10,10,11,4,6,8,9,10,11,10,10,7,8,9,10,11,12,11,11,8,9,10,11,12,12,11,12,9,10,11,12,12,12,12,12,10,11,12,12,13,13,12,13,9,10,11,12,12,12,13,13,10,10,11,12,12,13,13,13];$e.t11l=[2,4,6,8,9,10,9,10,4,5,6,8,10,10,9,10,6,7,8,9,10,11,10,10,8,8,9,11,10,12,10,11,9,10,10,11,11,12,11,12,9,10,11,12,12,13,12,13,9,9,9,10,11,12,12,12,9,9,10,11,12,12,12,12];$e.t12l=[4,4,6,8,9,10,10,10,4,5,6,7,9,9,10,10,6,6,7,8,9,10,9,10,7,7,8,8,9,10,10,10,8,8,9,9,10,10,10,11,9,9,10,10,10,11,10,11,9,9,9,10,10,11,11,12,10,10,10,11,11,11,11,12];$e.t13l=[1,5,7,8,9,10,10,11,10,11,12,12,13,13,14,14,4,6,8,9,10,10,11,11,11,11,12,12,13,14,14,14,7,8,9,10,11,11,12,12,11,12,12,13,13,14,15,15,8,9,10,11,11,12,12,12,12,13,13,13,13,14,15,15,9,9,11,11,12,12,13,13,12,13,13,14,14,15,15,16,10,10,11,12,12,12,13,13,13,13,14,13,15,15,16,16,10,11,12,12,13,13,13,13,13,14,14,14,15,15,16,16,11,11,12,13,13,13,14,14,14,14,15,15,15,16,18,18,10,10,11,12,12,13,13,14,14,14,14,15,15,16,17,17,11,11,12,12,13,13,13,15,14,15,15,16,16,16,18,17,11,12,12,13,13,14,14,15,14,15,16,15,16,17,18,19,12,12,12,13,14,14,14,14,15,15,15,16,17,17,17,18,12,13,13,14,14,15,14,15,16,16,17,17,17,18,18,18,13,13,14,15,15,15,16,16,16,16,16,17,18,17,18,18,14,14,14,15,15,15,17,16,16,19,17,17,17,19,18,18,13,14,15,16,16,16,17,16,17,17,18,18,21,20,21,18];$e.t15l=[3,5,6,8,8,9,10,10,10,11,11,12,12,12,13,14,5,5,7,8,9,9,10,10,10,11,11,12,12,12,13,13,6,7,7,8,9,9,10,10,10,11,11,12,12,13,13,13,7,8,8,9,9,10,10,11,11,11,12,12,12,13,13,13,8,8,9,9,10,10,11,11,11,11,12,12,12,13,13,13,9,9,9,10,10,10,11,11,11,11,12,12,13,13,13,14,10,9,10,10,10,11,11,11,11,12,12,12,13,13,14,14,10,10,10,11,11,11,11,12,12,12,12,12,13,13,13,14,10,10,10,11,11,11,11,12,12,12,12,13,13,14,14,14,10,10,11,11,11,11,12,12,12,13,13,13,13,14,14,14,11,11,11,11,12,12,12,12,12,13,13,13,13,14,15,14,11,11,11,11,12,12,12,12,13,13,13,13,14,14,14,15,12,12,11,12,12,12,13,13,13,13,13,13,14,14,15,15,12,12,12,12,12,13,13,13,13,14,14,14,14,14,15,15,13,13,13,13,13,13,13,13,14,14,14,14,15,15,14,15,13,13,13,13,13,13,13,14,14,14,14,14,15,15,15,15];$e.t16_5l=[1,5,7,9,10,10,11,11,12,12,12,13,13,13,14,11,4,6,8,9,10,11,11,11,12,12,12,13,14,13,14,11,7,8,9,10,11,11,12,12,13,12,13,13,13,14,14,12,9,9,10,11,11,12,12,12,13,13,14,14,14,15,15,13,10,10,11,11,12,12,13,13,13,14,14,14,15,15,15,12,10,10,11,11,12,13,13,14,13,14,14,15,15,15,16,13,11,11,11,12,13,13,13,13,14,14,14,14,15,15,16,13,11,11,12,12,13,13,13,14,14,15,15,15,15,17,17,13,11,12,12,13,13,13,14,14,15,15,15,15,16,16,16,13,12,12,12,13,13,14,14,15,15,15,15,16,15,16,15,14,12,13,12,13,14,14,14,14,15,16,16,16,17,17,16,13,13,13,13,13,14,14,15,16,16,16,16,16,16,15,16,14,13,14,14,14,14,15,15,15,15,17,16,16,16,16,18,14,15,14,14,14,15,15,16,16,16,18,17,17,17,19,17,14,14,15,13,14,16,16,15,16,16,17,18,17,19,17,16,14,11,11,11,12,12,13,13,13,14,14,14,14,14,14,14,12];$e.t16l=[1,5,7,9,10,10,11,11,12,12,12,13,13,13,14,10,4,6,8,9,10,11,11,11,12,12,12,13,14,13,14,10,7,8,9,10,11,11,12,12,13,12,13,13,13,14,14,11,9,9,10,11,11,12,12,12,13,13,14,14,14,15,15,12,10,10,11,11,12,12,13,13,13,14,14,14,15,15,15,11,10,10,11,11,12,13,13,14,13,14,14,15,15,15,16,12,11,11,11,12,13,13,13,13,14,14,14,14,15,15,16,12,11,11,12,12,13,13,13,14,14,15,15,15,15,17,17,12,11,12,12,13,13,13,14,14,15,15,15,15,16,16,16,12,12,12,12,13,13,14,14,15,15,15,15,16,15,16,15,13,12,13,12,13,14,14,14,14,15,16,16,16,17,17,16,12,13,13,13,13,14,14,15,16,16,16,16,16,16,15,16,13,13,14,14,14,14,15,15,15,15,17,16,16,16,16,18,13,15,14,14,14,15,15,16,16,16,18,17,17,17,19,17,13,14,15,13,14,16,16,15,16,16,17,18,17,19,17,16,13,10,10,10,11,11,12,12,12,13,13,13,13,13,13,13,10];$e.t24l=[4,5,7,8,9,10,10,11,11,12,12,12,12,12,13,10,5,6,7,8,9,10,10,11,11,11,12,12,12,12,12,10,7,7,8,9,9,10,10,11,11,11,11,12,12,12,13,9,8,8,9,9,10,10,10,11,11,11,11,12,12,12,12,9,9,9,9,10,10,10,10,11,11,11,12,12,12,12,13,9,10,9,10,10,10,10,11,11,11,11,12,12,12,12,12,9,10,10,10,10,10,11,11,11,11,12,12,12,12,12,13,9,11,10,10,10,11,11,11,11,12,12,12,12,12,13,13,10,11,11,11,11,11,11,11,11,11,12,12,12,12,13,13,10,11,11,11,11,11,11,11,12,12,12,12,12,13,13,13,10,12,11,11,11,11,12,12,12,12,12,12,13,13,13,13,10,12,12,11,11,11,12,12,12,12,12,12,13,13,13,13,10,12,12,12,12,12,12,12,12,12,12,13,13,13,13,13,10,12,12,12,12,12,12,12,12,13,13,13,13,13,13,13,10,13,12,12,12,12,12,12,13,13,13,13,13,13,13,13,10,9,9,9,9,9,9,9,9,9,9,9,10,10,10,10,6];$e.t32l=[1,5,5,7,5,8,7,9,5,7,7,9,7,9,9,10];$e.t33l=[4,5,5,6,5,6,6,7,5,6,6,7,6,7,7,8];$e.ht=[new ct(0,0,null,null),new ct(2,0,$e.t1HB,$e.t1l),new ct(3,0,$e.t2HB,$e.t2l),new ct(3,0,$e.t3HB,$e.t3l),new ct(0,0,null,null),new ct(4,0,$e.t5HB,$e.t5l),new ct(4,0,$e.t6HB,$e.t6l),new ct(6,0,$e.t7HB,$e.t7l),new ct(6,0,$e.t8HB,$e.t8l),new ct(6,0,$e.t9HB,$e.t9l),new ct(8,0,$e.t10HB,$e.t10l),new ct(8,0,$e.t11HB,$e.t11l),new ct(8,0,$e.t12HB,$e.t12l),new ct(16,0,$e.t13HB,$e.t13l),new ct(0,0,null,$e.t16_5l),new ct(16,0,$e.t15HB,$e.t15l),new ct(1,1,$e.t16HB,$e.t16l),new ct(2,3,$e.t16HB,$e.t16l),new ct(3,7,$e.t16HB,$e.t16l),new ct(4,15,$e.t16HB,$e.t16l),new ct(6,63,$e.t16HB,$e.t16l),new ct(8,255,$e.t16HB,$e.t16l),new ct(10,1023,$e.t16HB,$e.t16l),new ct(13,8191,$e.t16HB,$e.t16l),new ct(4,15,$e.t24HB,$e.t24l),new ct(5,31,$e.t24HB,$e.t24l),new ct(6,63,$e.t24HB,$e.t24l),new ct(7,127,$e.t24HB,$e.t24l),new ct(8,255,$e.t24HB,$e.t24l),new ct(9,511,$e.t24HB,$e.t24l),new ct(11,2047,$e.t24HB,$e.t24l),new ct(13,8191,$e.t24HB,$e.t24l),new ct(0,0,$e.t32HB,$e.t32l),new ct(0,0,$e.t33HB,$e.t33l)];$e.largetbl=[65540,327685,458759,589832,655369,655370,720906,720907,786443,786444,786444,851980,851980,851980,917517,655370,262149,393222,524295,589832,655369,720906,720906,720907,786443,786443,786444,851980,917516,851980,917516,655370,458759,524295,589832,655369,720905,720906,786442,786443,851979,786443,851979,851980,851980,917516,917517,720905,589832,589832,655369,720905,720906,786442,786442,786443,851979,851979,917515,917516,917516,983052,983052,786441,655369,655369,720905,720906,786442,786442,851978,851979,851979,917515,917516,917516,983052,983052,983053,720905,655370,655369,720906,720906,786442,851978,851979,917515,851979,917515,917516,983052,983052,983052,1048588,786441,720906,720906,720906,786442,851978,851979,851979,851979,917515,917516,917516,917516,983052,983052,1048589,786441,720907,720906,786442,786442,851979,851979,851979,917515,917516,983052,983052,983052,983052,1114125,1114125,786442,720907,786443,786443,851979,851979,851979,917515,917515,983051,983052,983052,983052,1048588,1048589,1048589,786442,786443,786443,786443,851979,851979,917515,917515,983052,983052,983052,983052,1048588,983053,1048589,983053,851978,786444,851979,786443,851979,917515,917516,917516,917516,983052,1048588,1048588,1048589,1114125,1114125,1048589,786442,851980,851980,851979,851979,917515,917516,983052,1048588,1048588,1048588,1048588,1048589,1048589,983053,1048589,851978,851980,917516,917516,917516,917516,983052,983052,983052,983052,1114124,1048589,1048589,1048589,1048589,1179661,851978,983052,917516,917516,917516,983052,983052,1048588,1048588,1048589,1179661,1114125,1114125,1114125,1245197,1114125,851978,917517,983052,851980,917516,1048588,1048588,983052,1048589,1048589,1114125,1179661,1114125,1245197,1114125,1048589,851978,655369,655369,655369,720905,720905,786441,786441,786441,851977,851977,851977,851978,851978,851978,851978,655366];$e.table23=[65538,262147,458759,262148,327684,458759,393222,458759,524296];$e.table56=[65539,262148,458758,524296,262148,327684,524294,589831,458757,524294,589831,655368,524295,524295,589832,655369];$e.bitrate_table=[[0,8,16,24,32,40,48,56,64,80,96,112,128,144,160,-1],[0,32,40,48,56,64,80,96,112,128,160,192,224,256,320,-1],[0,8,16,24,32,40,48,56,64,-1,-1,-1,-1,-1,-1,-1]];$e.samplerate_table=[[22050,24e3,16e3,-1],[44100,48e3,32e3,-1],[11025,12e3,8e3,-1]];$e.scfsi_band=[0,6,11,16,21];var ko=$e,_o,q0;function bh(){if(q0)return _o;q0=1;var e=ch,t=Et,r=t.VbrMode,a=t.Float,n=t.Util,i=t.new_float,s=t.new_int,o=t.assert,l=Gt(),c=gh,f=ti;p.Q_MAX=257,p.Q_MAX2=116,p.LARGE_BITS=1e5,p.IXMAX_VAL=8206;function p(){var _=To(),S=null,y=null,I=null;this.setModules=function(L,G,X){S=L,y=G,I=X};function M(L){return o(0<=L+p.Q_MAX2&&L<p.Q_MAX),N[L+p.Q_MAX2]}this.IPOW20=function(L){return o(0<=L&&L<p.Q_MAX),U[L]};var g=2220446049250313e-31,h=p.IXMAX_VAL,b=h+2,w=p.Q_MAX,d=p.Q_MAX2;p.LARGE_BITS;var $=100;this.nr_of_sfb_block=[[[6,5,5,5],[9,9,9,9],[6,9,9,9]],[[6,5,7,3],[9,9,12,6],[6,9,12,6]],[[11,10,0,0],[18,18,0,0],[15,18,0,0]],[[7,7,7,0],[12,12,12,0],[6,15,12,0]],[[6,6,6,3],[12,9,9,6],[6,12,9,6]],[[8,8,5,0],[15,12,9,0],[6,18,9,0]]];var R=[0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,2,2,3,3,3,2,0];this.pretab=R,this.sfBandIndex=[new e([0,6,12,18,24,30,36,44,54,66,80,96,116,140,168,200,238,284,336,396,464,522,576],[0,4,8,12,18,24,32,42,56,74,100,132,174,192],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0]),new e([0,6,12,18,24,30,36,44,54,66,80,96,114,136,162,194,232,278,332,394,464,540,576],[0,4,8,12,18,26,36,48,62,80,104,136,180,192],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0]),new e([0,6,12,18,24,30,36,44,54,66,80,96,116,140,168,200,238,284,336,396,464,522,576],[0,4,8,12,18,26,36,48,62,80,104,134,174,192],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0]),new e([0,4,8,12,16,20,24,30,36,44,52,62,74,90,110,134,162,196,238,288,342,418,576],[0,4,8,12,16,22,30,40,52,66,84,106,136,192],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0]),new e([0,4,8,12,16,20,24,30,36,42,50,60,72,88,106,128,156,190,230,276,330,384,576],[0,4,8,12,16,22,28,38,50,64,80,100,126,192],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0]),new e([0,4,8,12,16,20,24,30,36,44,54,66,82,102,126,156,194,240,296,364,448,550,576],[0,4,8,12,16,22,30,42,58,78,104,138,180,192],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0]),new e([0,6,12,18,24,30,36,44,54,66,80,96,116,140,168,200,238,284,336,396,464,522,576],[0/3,12/3,24/3,36/3,54/3,78/3,108/3,144/3,186/3,240/3,312/3,402/3,522/3,576/3],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0]),new e([0,6,12,18,24,30,36,44,54,66,80,96,116,140,168,200,238,284,336,396,464,522,576],[0/3,12/3,24/3,36/3,54/3,78/3,108/3,144/3,186/3,240/3,312/3,402/3,522/3,576/3],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0]),new e([0,12,24,36,48,60,72,88,108,132,160,192,232,280,336,400,476,566,568,570,572,574,576],[0/3,24/3,48/3,72/3,108/3,156/3,216/3,288/3,372/3,480/3,486/3,492/3,498/3,576/3],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0])];var N=i(w+d+1),U=i(w),q=i(b),W=i(b);this.adj43=W;function se(L,G){var X=I.ATHformula(G,L);return X-=$,X=Math.pow(10,X/10+L.ATHlower),X}function V(L){for(var G=L.internal_flags.ATH.l,X=L.internal_flags.ATH.psfb21,K=L.internal_flags.ATH.s,J=L.internal_flags.ATH.psfb12,F=L.internal_flags,E=L.out_samplerate,x=0;x<l.SBMAX_l;x++){var T=F.scalefac_band.l[x],k=F.scalefac_band.l[x+1];G[x]=a.MAX_VALUE;for(var z=T;z<k;z++){var te=z*E/1152,le=se(L,te);G[x]=Math.min(G[x],le)}}for(var x=0;x<l.PSFB21;x++){var T=F.scalefac_band.psfb21[x],k=F.scalefac_band.psfb21[x+1];X[x]=a.MAX_VALUE;for(var z=T;z<k;z++){var te=z*E/1152,le=se(L,te);X[x]=Math.min(X[x],le)}}for(var x=0;x<l.SBMAX_s;x++){var T=F.scalefac_band.s[x],k=F.scalefac_band.s[x+1];K[x]=a.MAX_VALUE;for(var z=T;z<k;z++){var te=z*E/384,le=se(L,te);K[x]=Math.min(K[x],le)}K[x]*=F.scalefac_band.s[x+1]-F.scalefac_band.s[x]}for(var x=0;x<l.PSFB12;x++){var T=F.scalefac_band.psfb12[x],k=F.scalefac_band.psfb12[x+1];J[x]=a.MAX_VALUE;for(var z=T;z<k;z++){var te=z*E/384,le=se(L,te);J[x]=Math.min(J[x],le)}J[x]*=F.scalefac_band.s[13]-F.scalefac_band.s[12]}if(L.noATH){for(var x=0;x<l.SBMAX_l;x++)G[x]=1e-20;for(var x=0;x<l.PSFB21;x++)X[x]=1e-20;for(var x=0;x<l.SBMAX_s;x++)K[x]=1e-20;for(var x=0;x<l.PSFB12;x++)J[x]=1e-20}F.ATH.floor=10*Math.log10(se(L,-1))}this.iteration_init=function(L){var G=L.internal_flags,X=G.l3_side,K;if(G.iteration_init_init==0){for(G.iteration_init_init=1,X.main_data_begin=0,V(L),q[0]=0,K=1;K<b;K++)q[K]=Math.pow(K,4/3);for(K=0;K<b-1;K++)W[K]=K+1-Math.pow(.5*(q[K]+q[K+1]),.75);for(W[K]=.5,K=0;K<w;K++)U[K]=Math.pow(2,(K-210)*-.1875);for(K=0;K<=w+d;K++)N[K]=Math.pow(2,(K-210-d)*.25);S.huffman_init(G);{var J,F,E,x;for(K=L.exp_nspsytune>>2&63,K>=32&&(K-=64),J=Math.pow(10,K/4/10),K=L.exp_nspsytune>>8&63,K>=32&&(K-=64),F=Math.pow(10,K/4/10),K=L.exp_nspsytune>>14&63,K>=32&&(K-=64),E=Math.pow(10,K/4/10),K=L.exp_nspsytune>>20&63,K>=32&&(K-=64),x=E*Math.pow(10,K/4/10),K=0;K<l.SBMAX_l;K++){var T;K<=6?T=J:K<=13?T=F:K<=20?T=E:T=x,G.nsPsy.longfact[K]=T}for(K=0;K<l.SBMAX_s;K++){var T;K<=5?T=J:K<=10?T=F:K<=11?T=E:T=x,G.nsPsy.shortfact[K]=T}}}},this.on_pe=function(L,G,X,K,J,F){var E=L.internal_flags,x=0,T,k=s(2),z,te=new c(x),le=y.ResvMaxBits(L,K,te,F);x=te.bits;var Z=x+le;for(Z>f.MAX_BITS_PER_GRANULE&&(Z=f.MAX_BITS_PER_GRANULE),T=0,z=0;z<E.channels_out;++z)X[z]=Math.min(f.MAX_BITS_PER_CHANNEL,x/E.channels_out),k[z]=0|X[z]*G[J][z]/700-X[z],k[z]>K*3/4&&(k[z]=K*3/4),k[z]<0&&(k[z]=0),k[z]+X[z]>f.MAX_BITS_PER_CHANNEL&&(k[z]=Math.max(0,f.MAX_BITS_PER_CHANNEL-X[z])),T+=k[z];if(T>le)for(z=0;z<E.channels_out;++z)k[z]=le*k[z]/T;for(z=0;z<E.channels_out;++z)X[z]+=k[z],le-=k[z];for(T=0,z=0;z<E.channels_out;++z)T+=X[z];if(T>f.MAX_BITS_PER_GRANULE){var ee=0;for(z=0;z<E.channels_out;++z)X[z]*=f.MAX_BITS_PER_GRANULE,X[z]/=T,ee+=X[z]}return Z},this.reduce_side=function(L,G,X,K){o(L[0]+L[1]<=f.MAX_BITS_PER_GRANULE);var J=.33*(.5-G)/.5;J<0&&(J=0),J>.5&&(J=.5);var F=0|J*.5*(L[0]+L[1]);F>f.MAX_BITS_PER_CHANNEL-L[0]&&(F=f.MAX_BITS_PER_CHANNEL-L[0]),F<0&&(F=0),L[1]>=125&&(L[1]-F>125?(L[0]<X&&(L[0]+=F),L[1]-=F):(L[0]+=L[1]-125,L[1]=125)),F=L[0]+L[1],F>K&&(L[0]=K*L[0]/F,L[1]=K*L[1]/F),o(L[0]<=f.MAX_BITS_PER_CHANNEL),o(L[1]<=f.MAX_BITS_PER_CHANNEL),o(L[0]+L[1]<=f.MAX_BITS_PER_GRANULE)},this.athAdjust=function(L,G,X){var K=90.30873362,J=94.82444863,F=n.FAST_LOG10_X(G,10),E=L*L,x=0;return F-=X,E>1e-20&&(x=1+n.FAST_LOG10_X(E,10/K)),x<0&&(x=0),F*=x,F+=X+K-J,Math.pow(10,.1*F)},this.calc_xmin=function(L,G,X,K){var J=0,F=L.internal_flags,E,x=0,T=0,k=F.ATH,z=X.xr,te=L.VBR==r.vbr_mtrh?1:0,le=F.masking_lower;for((L.VBR==r.vbr_mtrh||L.VBR==r.vbr_mt)&&(le=1),E=0;E<X.psy_lmax;E++){var Z,ee,_e,ye,Ie,ze;L.VBR==r.vbr_rh||L.VBR==r.vbr_mtrh?ee=athAdjust(k.adjust,k.l[E],k.floor):ee=k.adjust*k.l[E],Ie=X.width[E],_e=ee/Ie,ye=g,ze=Ie>>1,Z=0;do{var Be,Ae;Be=z[x]*z[x],Z+=Be,ye+=Be<_e?Be:_e,x++,Ae=z[x]*z[x],Z+=Ae,ye+=Ae<_e?Ae:_e,x++}while(--ze>0);if(Z>ee&&T++,E==l.SBPSY_l){var qe=ee*F.nsPsy.longfact[E];ye<qe&&(ye=qe)}if(te!=0&&(ee=ye),!L.ATHonly){var ut=G.en.l[E];if(ut>0){var qe;qe=Z*G.thm.l[E]*le/ut,te!=0&&(qe*=F.nsPsy.longfact[E]),ee<qe&&(ee=qe)}}te!=0?K[J++]=ee:K[J++]=ee*F.nsPsy.longfact[E]}var Ft=575;if(X.block_type!=l.SHORT_TYPE)for(var B=576;B--!=0&&_.EQ(z[B],0);)Ft=B;X.max_nonzero_coeff=Ft;for(var O=X.sfb_smin;E<X.psymax;O++,E+=3){var Ie,Re,Ne;for(L.VBR==r.vbr_rh||L.VBR==r.vbr_mtrh?Ne=athAdjust(k.adjust,k.s[O],k.floor):Ne=k.adjust*k.s[O],Ie=X.width[E],Re=0;Re<3;Re++){var Z=0,ee,_e,ye,ze=Ie>>1;_e=Ne/Ie,ye=g;do{var Be,Ae;Be=z[x]*z[x],Z+=Be,ye+=Be<_e?Be:_e,x++,Ae=z[x]*z[x],Z+=Ae,ye+=Ae<_e?Ae:_e,x++}while(--ze>0);if(Z>Ne&&T++,O==l.SBPSY_s){var qe=Ne*F.nsPsy.shortfact[O];ye<qe&&(ye=qe)}if(te!=0?ee=ye:ee=Ne,!L.ATHonly&&!L.ATHshort){var ut=G.en.s[O][Re];if(ut>0){var qe;qe=Z*G.thm.s[O][Re]*le/ut,te!=0&&(qe*=F.nsPsy.shortfact[O]),ee<qe&&(ee=qe)}}te!=0?K[J++]=ee:K[J++]=ee*F.nsPsy.shortfact[O]}L.useTemporal&&(K[J-3]>K[J-3+1]&&(K[J-3+1]+=(K[J-3]-K[J-3+1])*F.decay),K[J-3+1]>K[J-3+2]&&(K[J-3+2]+=(K[J-3+1]-K[J-3+2])*F.decay))}return T};function v(L){this.s=L}this.calc_noise_core=function(L,G,X,K){var J=0,F=G.s,E=L.l3_enc;if(F>L.count1)for(;X--!=0;){var x;x=L.xr[F],F++,J+=x*x,x=L.xr[F],F++,J+=x*x}else if(F>L.big_values){var T=i(2);for(T[0]=0,T[1]=K;X--!=0;){var x;x=Math.abs(L.xr[F])-T[E[F]],F++,J+=x*x,x=Math.abs(L.xr[F])-T[E[F]],F++,J+=x*x}}else for(;X--!=0;){var x;x=Math.abs(L.xr[F])-q[E[F]]*K,F++,J+=x*x,x=Math.abs(L.xr[F])-q[E[F]]*K,F++,J+=x*x}return G.s=F,J},this.calc_noise=function(L,G,X,K,J){var F=0,E=0,x,T,k=0,z=0,te=0,le=-20,Z=0,ee=L.scalefac,_e=0;for(K.over_SSD=0,x=0;x<L.psymax;x++){var ye=L.global_gain-(ee[_e++]+(L.preflag!=0?R[x]:0)<<L.scalefac_scale+1)-L.subblock_gain[L.window[x]]*8,Ie=0;if(J!=null&&J.step[x]==ye)Ie=J.noise[x],Z+=L.width[x],X[F++]=Ie/G[E++],Ie=J.noise_log[x];else{var ze=M(ye);if(T=L.width[x]>>1,Z+L.width[x]>L.max_nonzero_coeff){var Be;Be=L.max_nonzero_coeff-Z+1,Be>0?T=Be>>1:T=0}var Ae=new v(Z);Ie=this.calc_noise_core(L,Ae,T,ze),Z=Ae.s,J!=null&&(J.step[x]=ye,J.noise[x]=Ie),Ie=X[F++]=Ie/G[E++],Ie=n.FAST_LOG10(Math.max(Ie,1e-20)),J!=null&&(J.noise_log[x]=Ie)}if(J!=null&&(J.global_gain=L.global_gain),te+=Ie,Ie>0){var qe;qe=Math.max(0|Ie*10+.5,1),K.over_SSD+=qe*qe,k++,z+=Ie}le=Math.max(le,Ie)}return K.over_count=k,K.tot_noise=te,K.over_noise=z,K.max_noise=le,k},this.set_pinfo=function(L,G,X,K,J){var F=L.internal_flags,E,x,T,k,z,te=G.scalefac_scale==0?.5:1,le=G.scalefac,Z=i(L3Side.SFBMAX),ee=i(L3Side.SFBMAX),_e=new CalcNoiseResult;calc_xmin(L,X,G,Z),calc_noise(G,Z,ee,_e,null);var ye=0;for(x=G.sfb_lmax,G.block_type!=l.SHORT_TYPE&&G.mixed_block_flag==0&&(x=22),E=0;E<x;E++){var Ie=F.scalefac_band.l[E],ze=F.scalefac_band.l[E+1],Be=ze-Ie;for(k=0;ye<ze;ye++)k+=G.xr[ye]*G.xr[ye];k/=Be,z=1e15,F.pinfo.en[K][J][E]=z*k,F.pinfo.xfsf[K][J][E]=z*Z[E]*ee[E]/Be,X.en.l[E]>0&&!L.ATHonly?k=k/X.en.l[E]:k=0,F.pinfo.thr[K][J][E]=z*Math.max(k*X.thm.l[E],F.ATH.l[E]),F.pinfo.LAMEsfb[K][J][E]=0,G.preflag!=0&&E>=11&&(F.pinfo.LAMEsfb[K][J][E]=-te*R[E]),E<l.SBPSY_l&&(o(le[E]>=0),F.pinfo.LAMEsfb[K][J][E]-=te*le[E])}if(G.block_type==l.SHORT_TYPE)for(x=E,E=G.sfb_smin;E<l.SBMAX_s;E++)for(var Ie=F.scalefac_band.s[E],ze=F.scalefac_band.s[E+1],Be=ze-Ie,Ae=0;Ae<3;Ae++){for(k=0,T=Ie;T<ze;T++)k+=G.xr[ye]*G.xr[ye],ye++;k=Math.max(k/Be,1e-20),z=1e15,F.pinfo.en_s[K][J][3*E+Ae]=z*k,F.pinfo.xfsf_s[K][J][3*E+Ae]=z*Z[x]*ee[x]/Be,X.en.s[E][Ae]>0?k=k/X.en.s[E][Ae]:k=0,(L.ATHonly||L.ATHshort)&&(k=0),F.pinfo.thr_s[K][J][3*E+Ae]=z*Math.max(k*X.thm.s[E][Ae],F.ATH.s[E]),F.pinfo.LAMEsfb_s[K][J][3*E+Ae]=-2*G.subblock_gain[Ae],E<l.SBPSY_s&&(F.pinfo.LAMEsfb_s[K][J][3*E+Ae]-=te*le[x]),x++}F.pinfo.LAMEqss[K][J]=G.global_gain,F.pinfo.LAMEmainbits[K][J]=G.part2_3_length+G.part2_length,F.pinfo.LAMEsfbits[K][J]=G.part2_length,F.pinfo.over[K][J]=_e.over_count,F.pinfo.max_noise[K][J]=_e.max_noise*10,F.pinfo.over_noise[K][J]=_e.over_noise*10,F.pinfo.tot_noise[K][J]=_e.tot_noise*10,F.pinfo.over_SSD[K][J]=_e.over_SSD}}return _o=p,_o}var mo,H0;function yh(){if(H0)return mo;H0=1;var e=Et,t=e.System,r=e.Arrays,a=e.new_int,n=e.assert,i=Gt(),s=ko,o=$o,l=bh();function c(){var f=null;this.qupvt=null,this.setModules=function(F){this.qupvt=F,f=F};function p(F){this.bits=0|F}var _=[[0,0],[0,0],[0,0],[0,0],[0,0],[0,1],[1,1],[1,1],[1,2],[2,2],[2,3],[2,3],[3,4],[3,4],[3,4],[4,5],[4,5],[4,6],[5,6],[5,6],[5,7],[6,7],[6,7]];function S(F,E,x,T,k,z){var te=.5946/E;for(F=F>>1;F--!=0;)k[z++]=te>x[T++]?0:1,k[z++]=te>x[T++]?0:1}function y(F,E,x,T,k,z){F=F>>1;var te=F%2;for(F=F>>1;F--!=0;){var le,Z,ee,_e,ye,Ie,ze,Be;le=x[T++]*E,Z=x[T++]*E,ye=0|le,ee=x[T++]*E,Ie=0|Z,_e=x[T++]*E,ze=0|ee,le+=f.adj43[ye],Be=0|_e,Z+=f.adj43[Ie],k[z++]=0|le,ee+=f.adj43[ze],k[z++]=0|Z,_e+=f.adj43[Be],k[z++]=0|ee,k[z++]=0|_e}if(te!=0){var le,Z,ye,Ie;le=x[T++]*E,Z=x[T++]*E,ye=0|le,Ie=0|Z,le+=f.adj43[ye],Z+=f.adj43[Ie],k[z++]=0|le,k[z++]=0|Z}}function I(F,E,x,T,k){var z,te,le=0,Z,ee=0,_e=0,ye=0,Ie=E,ze=0,Be=Ie,Ae=0,qe=F,ut=0;for(Z=k!=null&&T.global_gain==k.global_gain,T.block_type==i.SHORT_TYPE?te=38:te=21,z=0;z<=te;z++){var Ft=-1;if((Z||T.block_type==i.NORM_TYPE)&&(Ft=T.global_gain-(T.scalefac[z]+(T.preflag!=0?f.pretab[z]:0)<<T.scalefac_scale+1)-T.subblock_gain[T.window[z]]*8),n(T.width[z]>=0),Z&&k.step[z]==Ft)ee!=0&&(y(ee,x,qe,ut,Be,Ae),ee=0),_e!=0&&(S(_e,x,qe,ut,Be,Ae),_e=0);else{var B=T.width[z];if(le+T.width[z]>T.max_nonzero_coeff){var O;O=T.max_nonzero_coeff-le+1,r.fill(E,T.max_nonzero_coeff,576,0),B=O,B<0&&(B=0),z=te+1}if(ee==0&&_e==0&&(Be=Ie,Ae=ze,qe=F,ut=ye),k!=null&&k.sfb_count1>0&&z>=k.sfb_count1&&k.step[z]>0&&Ft>=k.step[z]?(ee!=0&&(y(ee,x,qe,ut,Be,Ae),ee=0,Be=Ie,Ae=ze,qe=F,ut=ye),_e+=B):(_e!=0&&(S(_e,x,qe,ut,Be,Ae),_e=0,Be=Ie,Ae=ze,qe=F,ut=ye),ee+=B),B<=0){_e!=0&&(S(_e,x,qe,ut,Be,Ae),_e=0),ee!=0&&(y(ee,x,qe,ut,Be,Ae),ee=0);break}}z<=te&&(ze+=T.width[z],ye+=T.width[z],le+=T.width[z])}ee!=0&&(y(ee,x,qe,ut,Be,Ae),ee=0),_e!=0&&(S(_e,x,qe,ut,Be,Ae),_e=0)}function M(F,E,x){var T=0,k=0;do{var z=F[E++],te=F[E++];T<z&&(T=z),k<te&&(k=te)}while(E<x);return T<k&&(T=k),T}function g(F,E,x,T,k,z){var te=s.ht[T].xlen*65536+s.ht[k].xlen,le=0,Z;do{var ee=F[E++],_e=F[E++];ee!=0&&(ee>14&&(ee=15,le+=te),ee*=16),_e!=0&&(_e>14&&(_e=15,le+=te),ee+=_e),le+=s.largetbl[ee]}while(E<x);return Z=le&65535,le>>=16,le>Z&&(le=Z,T=k),z.bits+=le,T}function h(F,E,x,T){var k=0,z=s.ht[1].hlen;do{var te=F[E+0]*2+F[E+1];E+=2,k+=z[te]}while(E<x);return T.bits+=k,1}function b(F,E,x,T,k){var z=0,te,le=s.ht[T].xlen,Z;T==2?Z=s.table23:Z=s.table56;do{var ee=F[E+0]*le+F[E+1];E+=2,z+=Z[ee]}while(E<x);return te=z&65535,z>>=16,z>te&&(z=te,T++),k.bits+=z,T}function w(F,E,x,T,k){var z=0,te=0,le=0,Z=s.ht[T].xlen,ee=s.ht[T].hlen,_e=s.ht[T+1].hlen,ye=s.ht[T+2].hlen;do{var Ie=F[E+0]*Z+F[E+1];E+=2,z+=ee[Ie],te+=_e[Ie],le+=ye[Ie]}while(E<x);var ze=T;return z>te&&(z=te,ze++),z>le&&(z=le,ze=T+2),k.bits+=z,ze}var d=[1,2,5,7,7,10,10,13,13,13,13,13,13,13,13];function $(F,E,x,T){var k=M(F,E,x);switch(k){case 0:return k;case 1:return h(F,E,x,T);case 2:case 3:return b(F,E,x,d[k-1],T);case 4:case 5:case 6:case 7:case 8:case 9:case 10:case 11:case 12:case 13:case 14:case 15:return w(F,E,x,d[k-1],T);default:if(k>l.IXMAX_VAL)return T.bits=l.LARGE_BITS,-1;k-=15;var z;for(z=24;z<32&&!(s.ht[z].linmax>=k);z++);var te;for(te=z-8;te<24&&!(s.ht[te].linmax>=k);te++);return g(F,E,x,te,z,T)}}this.noquant_count_bits=function(F,E,x){var T=E.l3_enc,k=Math.min(576,E.max_nonzero_coeff+2>>1<<1);for(x!=null&&(x.sfb_count1=0);k>1&&!(T[k-1]|T[k-2]);k-=2);E.count1=k;for(var z=0,te=0;k>3;k-=4){var le;if(((T[k-1]|T[k-2]|T[k-3]|T[k-4])&2147483647)>1)break;le=((T[k-4]*2+T[k-3])*2+T[k-2])*2+T[k-1],z+=s.t32l[le],te+=s.t33l[le]}var Z=z;if(E.count1table_select=0,z>te&&(Z=te,E.count1table_select=1),E.count1bits=Z,E.big_values=k,k==0)return Z;if(E.block_type==i.SHORT_TYPE)z=3*F.scalefac_band.s[3],z>E.big_values&&(z=E.big_values),te=E.big_values;else if(E.block_type==i.NORM_TYPE){if(z=E.region0_count=F.bv_scf[k-2],te=E.region1_count=F.bv_scf[k-1],n(z+te+2<i.SBPSY_l),te=F.scalefac_band.l[z+te+2],z=F.scalefac_band.l[z+1],te<k){var ee=new p(Z);E.table_select[2]=$(T,te,k,ee),Z=ee.bits}}else E.region0_count=7,E.region1_count=i.SBMAX_l-1-7-1,z=F.scalefac_band.l[8],te=k,z>te&&(z=te);if(z=Math.min(z,k),te=Math.min(te,k),0<z){var ee=new p(Z);E.table_select[0]=$(T,0,z,ee),Z=ee.bits}if(z<te){var ee=new p(Z);E.table_select[1]=$(T,z,te,ee),Z=ee.bits}if(F.use_best_huffman==2&&(E.part2_3_length=Z,best_huffman_divide(F,E),Z=E.part2_3_length),x!=null&&E.block_type==i.NORM_TYPE){for(var _e=0;F.scalefac_band.l[_e]<E.big_values;)_e++;x.sfb_count1=_e}return Z},this.count_bits=function(F,E,x,T){var k=x.l3_enc,z=l.IXMAX_VAL/f.IPOW20(x.global_gain);if(x.xrpow_max>z)return l.LARGE_BITS;if(I(E,k,f.IPOW20(x.global_gain),x,T),F.substep_shaping&2)for(var te=0,le=x.global_gain+x.scalefac_scale,Z=.634521682242439/f.IPOW20(le),ee=0;ee<x.sfbmax;ee++){var _e=x.width[ee];if(F.pseudohalf[ee]==0)te+=_e;else{var ye;for(ye=te,te+=_e;ye<te;++ye)k[ye]=E[ye]>=Z?k[ye]:0}}return this.noquant_count_bits(F,x,T)};function R(F,E,x,T,k,z,te){for(var le=E.big_values,Z=0;Z<=22;Z++)T[Z]=l.LARGE_BITS;for(var Z=0;Z<16;Z++){var ee=F.scalefac_band.l[Z+1];if(ee>=le)break;var _e=0,ye=new p(_e),Ie=$(x,0,ee,ye);_e=ye.bits;for(var ze=0;ze<8;ze++){var Be=F.scalefac_band.l[Z+ze+2];if(Be>=le)break;var Ae=_e;ye=new p(Ae);var qe=$(x,ee,Be,ye);Ae=ye.bits,T[Z+ze]>Ae&&(T[Z+ze]=Ae,k[Z+ze]=Z,z[Z+ze]=Ie,te[Z+ze]=qe)}}}function N(F,E,x,T,k,z,te,le){for(var Z=E.big_values,ee=2;ee<i.SBMAX_l+1;ee++){var _e=F.scalefac_band.l[ee];if(_e>=Z)break;var ye=k[ee-2]+E.count1bits;if(x.part2_3_length<=ye)break;var Ie=new p(ye),ze=$(T,_e,Z,Ie);ye=Ie.bits,!(x.part2_3_length<=ye)&&(x.assign(E),x.part2_3_length=ye,x.region0_count=z[ee-2],x.region1_count=ee-2-z[ee-2],x.table_select[0]=te[ee-2],x.table_select[1]=le[ee-2],x.table_select[2]=ze)}}this.best_huffman_divide=function(F,E){var x=new o,T=E.l3_enc,k=a(23),z=a(23),te=a(23),le=a(23);if(!(E.block_type==i.SHORT_TYPE&&F.mode_gr==1)){x.assign(E),E.block_type==i.NORM_TYPE&&(R(F,E,T,k,z,te,le),N(F,x,E,T,k,z,te,le));var Z=x.big_values;if(!(Z==0||(T[Z-2]|T[Z-1])>1)&&(Z=E.count1+2,!(Z>576))){x.assign(E),x.count1=Z;for(var ee=0,_e=0;Z>x.big_values;Z-=4){var ye=((T[Z-4]*2+T[Z-3])*2+T[Z-2])*2+T[Z-1];ee+=s.t32l[ye],_e+=s.t33l[ye]}if(x.big_values=Z,x.count1table_select=0,ee>_e&&(ee=_e,x.count1table_select=1),x.count1bits=ee,x.block_type==i.NORM_TYPE)N(F,x,E,T,k,z,te,le);else{if(x.part2_3_length=ee,ee=F.scalefac_band.l[8],ee>Z&&(ee=Z),ee>0){var Ie=new p(x.part2_3_length);x.table_select[0]=$(T,0,ee,Ie),x.part2_3_length=Ie.bits}if(Z>ee){var Ie=new p(x.part2_3_length);x.table_select[1]=$(T,ee,Z,Ie),x.part2_3_length=Ie.bits}E.part2_3_length>x.part2_3_length&&E.assign(x)}}}};var U=[1,1,1,1,8,2,2,2,4,4,4,8,8,8,16,16],q=[1,2,4,8,1,2,4,8,2,4,8,2,4,8,4,8],W=[0,0,0,0,3,1,1,1,2,2,2,3,3,3,4,4],se=[0,1,2,3,0,1,2,3,1,2,3,1,2,3,2,3];c.slen1_tab=W,c.slen2_tab=se;function V(F,E){for(var x,T=E.tt[1][F],k=E.tt[0][F],z=0;z<s.scfsi_band.length-1;z++){for(x=s.scfsi_band[z];x<s.scfsi_band[z+1]&&!(k.scalefac[x]!=T.scalefac[x]&&T.scalefac[x]>=0);x++);if(x==s.scfsi_band[z+1]){for(x=s.scfsi_band[z];x<s.scfsi_band[z+1];x++)T.scalefac[x]=-1;E.scfsi[F][z]=1}}var te=0,le=0;for(x=0;x<11;x++)T.scalefac[x]!=-1&&(le++,te<T.scalefac[x]&&(te=T.scalefac[x]));for(var Z=0,ee=0;x<i.SBPSY_l;x++)T.scalefac[x]!=-1&&(ee++,Z<T.scalefac[x]&&(Z=T.scalefac[x]));for(var z=0;z<16;z++)if(te<U[z]&&Z<q[z]){var _e=W[z]*le+se[z]*ee;T.part2_length>_e&&(T.part2_length=_e,T.scalefac_compress=z)}}this.best_scalefac_store=function(F,E,x,T){var k=T.tt[E][x],z,te,le,Z,ee=0;for(le=0,z=0;z<k.sfbmax;z++){var _e=k.width[z];for(le+=_e,Z=-_e;Z<0&&k.l3_enc[Z+le]==0;Z++);Z==0&&(k.scalefac[z]=ee=-2)}if(k.scalefac_scale==0&&k.preflag==0){var ye=0;for(z=0;z<k.sfbmax;z++)k.scalefac[z]>0&&(ye|=k.scalefac[z]);if(!(ye&1)&&ye!=0){for(z=0;z<k.sfbmax;z++)k.scalefac[z]>0&&(k.scalefac[z]>>=1);k.scalefac_scale=ee=1}}if(k.preflag==0&&k.block_type!=i.SHORT_TYPE&&F.mode_gr==2){for(z=11;z<i.SBPSY_l&&!(k.scalefac[z]<f.pretab[z]&&k.scalefac[z]!=-2);z++);if(z==i.SBPSY_l){for(z=11;z<i.SBPSY_l;z++)k.scalefac[z]>0&&(k.scalefac[z]-=f.pretab[z]);k.preflag=ee=1}}for(te=0;te<4;te++)T.scfsi[x][te]=0;for(F.mode_gr==2&&E==1&&T.tt[0][x].block_type!=i.SHORT_TYPE&&T.tt[1][x].block_type!=i.SHORT_TYPE&&(V(x,T),ee=0),z=0;z<k.sfbmax;z++)k.scalefac[z]==-2&&(k.scalefac[z]=0);ee!=0&&(F.mode_gr==2?this.scale_bitcount(k):this.scale_bitcount_lsf(F,k))};function v(F,E){for(var x=0;x<E;++x)if(F[x]<0)return!1;return!0}var L=[0,18,36,54,54,36,54,72,54,72,90,72,90,108,108,126],G=[0,18,36,54,51,35,53,71,52,70,88,69,87,105,104,122],X=[0,10,20,30,33,21,31,41,32,42,52,43,53,63,64,74];this.scale_bitcount=function(F){var E,x,T=0,k=0,z,te=F.scalefac;if(n(v(te,F.sfbmax)),F.block_type==i.SHORT_TYPE)z=L,F.mixed_block_flag!=0&&(z=G);else if(z=X,F.preflag==0){for(x=11;x<i.SBPSY_l&&!(te[x]<f.pretab[x]);x++);if(x==i.SBPSY_l)for(F.preflag=1,x=11;x<i.SBPSY_l;x++)te[x]-=f.pretab[x]}for(x=0;x<F.sfbdivide;x++)T<te[x]&&(T=te[x]);for(;x<F.sfbmax;x++)k<te[x]&&(k=te[x]);for(F.part2_length=l.LARGE_BITS,E=0;E<16;E++)T<U[E]&&k<q[E]&&F.part2_length>z[E]&&(F.part2_length=z[E],F.scalefac_compress=E);return F.part2_length==l.LARGE_BITS};var K=[[15,15,7,7],[15,15,7,0],[7,3,0,0],[15,31,31,0],[7,7,7,0],[3,3,0,0]];this.scale_bitcount_lsf=function(F,E){var x,T,k,z,te,le,Z,ee,_e=a(4),ye=E.scalefac;for(E.preflag!=0?x=2:x=0,Z=0;Z<4;Z++)_e[Z]=0;if(E.block_type==i.SHORT_TYPE){T=1;var Ie=f.nr_of_sfb_block[x][T];for(ee=0,k=0;k<4;k++)for(z=Ie[k]/3,Z=0;Z<z;Z++,ee++)for(te=0;te<3;te++)ye[ee*3+te]>_e[k]&&(_e[k]=ye[ee*3+te])}else{T=0;var Ie=f.nr_of_sfb_block[x][T];for(ee=0,k=0;k<4;k++)for(z=Ie[k],Z=0;Z<z;Z++,ee++)ye[ee]>_e[k]&&(_e[k]=ye[ee])}for(le=!1,k=0;k<4;k++)_e[k]>K[x][k]&&(le=!0);if(!le){var ze,Be,Ae,qe;for(E.sfb_partition_table=f.nr_of_sfb_block[x][T],k=0;k<4;k++)E.slen[k]=J[_e[k]];switch(ze=E.slen[0],Be=E.slen[1],Ae=E.slen[2],qe=E.slen[3],x){case 0:E.scalefac_compress=(ze*5+Be<<4)+(Ae<<2)+qe;break;case 1:E.scalefac_compress=400+(ze*5+Be<<2)+Ae;break;case 2:E.scalefac_compress=500+ze*3+Be;break;default:t.err.printf(`intensity stereo not implemented yet
`);break}}if(!le)for(n(E.sfb_partition_table!=null),E.part2_length=0,k=0;k<4;k++)E.part2_length+=E.slen[k]*E.sfb_partition_table[k];return le};var J=[0,1,2,2,3,3,3,3,4,4,4,4,4,4,4,4];this.huffman_init=function(F){for(var E=2;E<=576;E+=2){for(var x=0,T;F.scalefac_band.l[++x]<E;);for(T=_[x][0];F.scalefac_band.l[T+1]>E;)T--;for(T<0&&(T=_[x][0]),F.bv_scf[E-2]=T,T=_[x][1];F.scalefac_band.l[T+F.bv_scf[E-2]+2]>E;)T--;T<0&&(T=_[x][1]),F.bv_scf[E-1]=T}}}return mo=c,mo}var go,U0;function To(){if(U0)return go;U0=1;var e=Et,t=e.System,r=e.Arrays,a=e.new_byte,n=e.new_float_n,i=e.new_int,s=e.assert,o=yh(),l=ko,c=Gt(),f=ti;p.EQ=function(_,S){return Math.abs(_)>Math.abs(S)?Math.abs(_-S)<=Math.abs(_)*1e-6:Math.abs(_-S)<=Math.abs(S)*1e-6},p.NEQ=function(_,S){return!p.EQ(_,S)};function p(){var _=Eo(),S=this,y=32773,I=null,M=null,g=null,h=null;this.setModules=function(E,x,T,k){I=E,M=x,g=T,h=k};var b=null,w=0,d=0,$=0;this.getframebits=function(E){var x=E.internal_flags,T;x.bitrate_index!=0?T=l.bitrate_table[E.version][x.bitrate_index]:T=E.brate;var k=0|(E.version+1)*72e3*T/E.out_samplerate+x.padding;return 8*k};function R(E){t.arraycopy(E.header[E.w_ptr].buf,0,b,d,E.sideinfo_len),d+=E.sideinfo_len,w+=E.sideinfo_len*8,E.w_ptr=E.w_ptr+1&f.MAX_HEADER_BUF-1}function N(E,x,T){for(;T>0;){var k;$==0&&($=8,d++,s(d<_.LAME_MAXMP3BUFFER),s(E.header[E.w_ptr].write_timing>=w),E.header[E.w_ptr].write_timing==w&&R(E),b[d]=0),k=Math.min(T,$),T-=k,$-=k,b[d]|=x>>T<<$,w+=k}}function U(E,x,T){for(;T>0;){var k;$==0&&($=8,d++,s(d<_.LAME_MAXMP3BUFFER),b[d]=0),k=Math.min(T,$),T-=k,$-=k,b[d]|=x>>T<<$,w+=k}}function q(E,x){var T=E.internal_flags,k;if(x>=8&&(N(T,76,8),x-=8),x>=8&&(N(T,65,8),x-=8),x>=8&&(N(T,77,8),x-=8),x>=8&&(N(T,69,8),x-=8),x>=32){var z=g.getLameShortVersion();if(x>=32)for(k=0;k<z.length&&x>=8;++k)x-=8,N(T,z.charAt(k),8)}for(;x>=1;x-=1)N(T,T.ancillary_flag,1),T.ancillary_flag^=E.disable_reservoir?0:1}function W(E,x,T){for(var k=E.header[E.h_ptr].ptr;T>0;){var z=Math.min(T,8-(k&7));T-=z,E.header[E.h_ptr].buf[k>>3]|=x>>T<<8-(k&7)-z,k+=z}E.header[E.h_ptr].ptr=k}function se(E,x){E<<=8;for(var T=0;T<8;T++)E<<=1,x<<=1,(x^E)&65536&&(x^=y);return x}this.CRC_writeheader=function(E,x){var T=65535;T=se(x[2]&255,T),T=se(x[3]&255,T);for(var k=6;k<E.sideinfo_len;k++)T=se(x[k]&255,T);x[4]=byte(T>>8),x[5]=byte(T&255)};function V(E,x){var T=E.internal_flags,k,z,te;if(k=T.l3_side,T.header[T.h_ptr].ptr=0,r.fill(T.header[T.h_ptr].buf,0,T.sideinfo_len,0),E.out_samplerate<16e3?W(T,4094,12):W(T,4095,12),W(T,E.version,1),W(T,1,2),W(T,E.error_protection?0:1,1),W(T,T.bitrate_index,4),W(T,T.samplerate_index,2),W(T,T.padding,1),W(T,E.extension,1),W(T,E.mode.ordinal(),2),W(T,T.mode_ext,2),W(T,E.copyright,1),W(T,E.original,1),W(T,E.emphasis,2),E.error_protection&&W(T,0,16),E.version==1){for(s(k.main_data_begin>=0),W(T,k.main_data_begin,9),T.channels_out==2?W(T,k.private_bits,3):W(T,k.private_bits,5),te=0;te<T.channels_out;te++){var le;for(le=0;le<4;le++)W(T,k.scfsi[te][le],1)}for(z=0;z<2;z++)for(te=0;te<T.channels_out;te++){var Z=k.tt[z][te];W(T,Z.part2_3_length+Z.part2_length,12),W(T,Z.big_values/2,9),W(T,Z.global_gain,8),W(T,Z.scalefac_compress,4),Z.block_type!=c.NORM_TYPE?(W(T,1,1),W(T,Z.block_type,2),W(T,Z.mixed_block_flag,1),Z.table_select[0]==14&&(Z.table_select[0]=16),W(T,Z.table_select[0],5),Z.table_select[1]==14&&(Z.table_select[1]=16),W(T,Z.table_select[1],5),W(T,Z.subblock_gain[0],3),W(T,Z.subblock_gain[1],3),W(T,Z.subblock_gain[2],3)):(W(T,0,1),Z.table_select[0]==14&&(Z.table_select[0]=16),W(T,Z.table_select[0],5),Z.table_select[1]==14&&(Z.table_select[1]=16),W(T,Z.table_select[1],5),Z.table_select[2]==14&&(Z.table_select[2]=16),W(T,Z.table_select[2],5),s(0<=Z.region0_count&&Z.region0_count<16),s(0<=Z.region1_count&&Z.region1_count<8),W(T,Z.region0_count,4),W(T,Z.region1_count,3)),W(T,Z.preflag,1),W(T,Z.scalefac_scale,1),W(T,Z.count1table_select,1)}}else for(s(k.main_data_begin>=0),W(T,k.main_data_begin,8),W(T,k.private_bits,T.channels_out),z=0,te=0;te<T.channels_out;te++){var Z=k.tt[z][te];W(T,Z.part2_3_length+Z.part2_length,12),W(T,Z.big_values/2,9),W(T,Z.global_gain,8),W(T,Z.scalefac_compress,9),Z.block_type!=c.NORM_TYPE?(W(T,1,1),W(T,Z.block_type,2),W(T,Z.mixed_block_flag,1),Z.table_select[0]==14&&(Z.table_select[0]=16),W(T,Z.table_select[0],5),Z.table_select[1]==14&&(Z.table_select[1]=16),W(T,Z.table_select[1],5),W(T,Z.subblock_gain[0],3),W(T,Z.subblock_gain[1],3),W(T,Z.subblock_gain[2],3)):(W(T,0,1),Z.table_select[0]==14&&(Z.table_select[0]=16),W(T,Z.table_select[0],5),Z.table_select[1]==14&&(Z.table_select[1]=16),W(T,Z.table_select[1],5),Z.table_select[2]==14&&(Z.table_select[2]=16),W(T,Z.table_select[2],5),s(0<=Z.region0_count&&Z.region0_count<16),s(0<=Z.region1_count&&Z.region1_count<8),W(T,Z.region0_count,4),W(T,Z.region1_count,3)),W(T,Z.scalefac_scale,1),W(T,Z.count1table_select,1)}E.error_protection&&CRC_writeheader(T,T.header[T.h_ptr].buf);{var ee=T.h_ptr;s(T.header[ee].ptr==T.sideinfo_len*8),T.h_ptr=ee+1&f.MAX_HEADER_BUF-1,T.header[T.h_ptr].write_timing=T.header[ee].write_timing+x,T.h_ptr==T.w_ptr&&t.err.println(`Error: MAX_HEADER_BUF too small in bitstream.c 
`)}}function v(E,x){var T=l.ht[x.count1table_select+32],k,z=0,te=x.big_values,le=x.big_values;for(s(x.count1table_select<2),k=(x.count1-x.big_values)/4;k>0;--k){var Z=0,ee=0,_e;_e=x.l3_enc[te+0],_e!=0&&(ee+=8,x.xr[le+0]<0&&Z++),_e=x.l3_enc[te+1],_e!=0&&(ee+=4,Z*=2,x.xr[le+1]<0&&Z++),_e=x.l3_enc[te+2],_e!=0&&(ee+=2,Z*=2,x.xr[le+2]<0&&Z++),_e=x.l3_enc[te+3],_e!=0&&(ee++,Z*=2,x.xr[le+3]<0&&Z++),te+=4,le+=4,N(E,Z+T.table[ee],T.hlen[ee]),z+=T.hlen[ee]}return z}function L(E,x,T,k,z){var te=l.ht[x],le=0;if(x==0)return le;for(var Z=T;Z<k;Z+=2){var ee=0,_e=0,ye=te.xlen,Ie=te.xlen,ze=0,Be=z.l3_enc[Z],Ae=z.l3_enc[Z+1];if(Be!=0&&(z.xr[Z]<0&&ze++,ee--),x>15){if(Be>14){var qe=Be-15;s(qe<=te.linmax),ze|=qe<<1,_e=ye,Be=15}if(Ae>14){var ut=Ae-15;s(ut<=te.linmax),ze<<=ye,ze|=ut,_e+=ye,Ae=15}Ie=16}Ae!=0&&(ze<<=1,z.xr[Z+1]<0&&ze++,ee--),Be=Be*Ie+Ae,_e-=ee,ee+=te.hlen[Be],N(E,te.table[Be],ee),N(E,ze,_e),le+=ee+_e}return le}function G(E,x){var T=3*E.scalefac_band.s[3];T>x.big_values&&(T=x.big_values);var k=L(E,x.table_select[0],0,T,x);return k+=L(E,x.table_select[1],T,x.big_values,x),k}function X(E,x){var T,k,z,te;T=x.big_values;var le=x.region0_count+1;return s(le<E.scalefac_band.l.length),z=E.scalefac_band.l[le],le+=x.region1_count+1,s(le<E.scalefac_band.l.length),te=E.scalefac_band.l[le],z>T&&(z=T),te>T&&(te=T),k=L(E,x.table_select[0],0,z,x),k+=L(E,x.table_select[1],z,te,x),k+=L(E,x.table_select[2],te,T,x),k}function K(E){var x,T,k,z,te=0,le=E.internal_flags,Z=le.l3_side;if(E.version==1)for(x=0;x<2;x++)for(T=0;T<le.channels_out;T++){var ee=Z.tt[x][T],_e=o.slen1_tab[ee.scalefac_compress],ye=o.slen2_tab[ee.scalefac_compress];for(z=0,k=0;k<ee.sfbdivide;k++)ee.scalefac[k]!=-1&&(N(le,ee.scalefac[k],_e),z+=_e);for(;k<ee.sfbmax;k++)ee.scalefac[k]!=-1&&(N(le,ee.scalefac[k],ye),z+=ye);s(z==ee.part2_length),ee.block_type==c.SHORT_TYPE?z+=G(le,ee):z+=X(le,ee),z+=v(le,ee),s(z==ee.part2_3_length+ee.part2_length),te+=z}else for(x=0,T=0;T<le.channels_out;T++){var ee=Z.tt[x][T],Ie,ze,Be=0;if(s(ee.sfb_partition_table!=null),z=0,k=0,ze=0,ee.block_type==c.SHORT_TYPE){for(;ze<4;ze++){var Ae=ee.sfb_partition_table[ze]/3,qe=ee.slen[ze];for(Ie=0;Ie<Ae;Ie++,k++)N(le,Math.max(ee.scalefac[k*3+0],0),qe),N(le,Math.max(ee.scalefac[k*3+1],0),qe),N(le,Math.max(ee.scalefac[k*3+2],0),qe),Be+=3*qe}z+=G(le,ee)}else{for(;ze<4;ze++){var Ae=ee.sfb_partition_table[ze],qe=ee.slen[ze];for(Ie=0;Ie<Ae;Ie++,k++)N(le,Math.max(ee.scalefac[k],0),qe),Be+=qe}z+=X(le,ee)}z+=v(le,ee),s(z==ee.part2_3_length),s(Be==ee.part2_length),te+=Be+z}return te}function J(){this.total=0}function F(E,x){var T=E.internal_flags,k,z,te,le,Z;return Z=T.w_ptr,le=T.h_ptr-1,le==-1&&(le=f.MAX_HEADER_BUF-1),k=T.header[le].write_timing-w,x.total=k,k>=0&&(z=1+le-Z,le<Z&&(z=1+le-Z+f.MAX_HEADER_BUF),k-=z*8*T.sideinfo_len),te=S.getframebits(E),k+=te,x.total+=te,x.total%8!=0?x.total=1+x.total/8:x.total=x.total/8,x.total+=d+1,k<0&&t.err.println(`strange error flushing buffer ... 
`),k}this.flush_bitstream=function(E){var x=E.internal_flags,T,k,z=x.h_ptr-1;if(z==-1&&(z=f.MAX_HEADER_BUF-1),T=x.l3_side,!((k=F(E,new J))<0)){if(q(E,k),s(x.header[z].write_timing+this.getframebits(E)==w),x.ResvSize=0,T.main_data_begin=0,x.findReplayGain){var te=I.GetTitleGain(x.rgdata);s(NEQ(te,GainAnalysis.GAIN_NOT_ENOUGH_SAMPLES)),x.RadioGain=Math.floor(te*10+.5)|0}x.findPeakSample&&(x.noclipGainChange=Math.ceil(Math.log10(x.PeakSample/32767)*20*10)|0,x.noclipGainChange>0&&(EQ(E.scale,1)||EQ(E.scale,0))?x.noclipScale=Math.floor(32767/x.PeakSample*100)/100:x.noclipScale=-1)}},this.add_dummy_byte=function(E,x,T){for(var k=E.internal_flags,z;T-- >0;)for(U(k,x,8),z=0;z<f.MAX_HEADER_BUF;++z)k.header[z].write_timing+=8},this.format_bitstream=function(E){var x=E.internal_flags,T;T=x.l3_side;var k=this.getframebits(E);q(E,T.resvDrain_pre),V(E,k);var z=8*x.sideinfo_len;if(z+=K(E),q(E,T.resvDrain_post),z+=T.resvDrain_post,T.main_data_begin+=(k-z)/8,F(E,new J)!=x.ResvSize&&t.err.println("Internal buffer inconsistency. flushbits <> ResvSize"),T.main_data_begin*8!=x.ResvSize&&(t.err.printf(`bit reservoir error: 
l3_side.main_data_begin: %d 
Resvoir size:             %d 
resv drain (post)         %d 
resv drain (pre)          %d 
header and sideinfo:      %d 
data bits:                %d 
total bits:               %d (remainder: %d) 
bitsperframe:             %d 
`,8*T.main_data_begin,x.ResvSize,T.resvDrain_post,T.resvDrain_pre,8*x.sideinfo_len,z-T.resvDrain_post-8*x.sideinfo_len,z,z%8,k),t.err.println("This is a fatal error.  It has several possible causes:"),t.err.println("90%%  LAME compiled with buggy version of gcc using advanced optimizations"),t.err.println(" 9%%  Your system is overclocked"),t.err.println(" 1%%  bug in LAME encoding library"),x.ResvSize=T.main_data_begin*8),w>1e9){var te;for(te=0;te<f.MAX_HEADER_BUF;++te)x.header[te].write_timing-=w;w=0}return 0},this.copy_buffer=function(E,x,T,k,z){var te=d+1;if(te<=0)return 0;if(k!=0&&te>k)return-1;if(t.arraycopy(b,0,x,T,te),d=-1,$=0,z!=0){var le=i(1);if(le[0]=E.nMusicCRC,h.updateMusicCRC(le,x,T,te),E.nMusicCRC=le[0],te>0&&(E.VBR_seek_table.nBytesWritten+=te),E.decode_on_the_fly){for(var Z=n([2,1152]),ee=te,_e=-1,ye;_e!=0;)if(_e=M.hip_decode1_unclipped(E.hip,x,T,ee,Z[0],Z[1]),ee=0,_e==-1&&(_e=0),_e>0){if(E.findPeakSample){for(ye=0;ye<_e;ye++)Z[0][ye]>E.PeakSample?E.PeakSample=Z[0][ye]:-Z[0][ye]>E.PeakSample&&(E.PeakSample=-Z[0][ye]);if(E.channels_out>1)for(ye=0;ye<_e;ye++)Z[1][ye]>E.PeakSample?E.PeakSample=Z[1][ye]:-Z[1][ye]>E.PeakSample&&(E.PeakSample=-Z[1][ye])}if(E.findReplayGain&&I.AnalyzeSamples(E.rgdata,Z[0],0,Z[1],0,_e,E.channels_out)==GainAnalysis.GAIN_ANALYSIS_ERROR)return-6}}}return te},this.init_bit_stream_w=function(E){b=a(_.LAME_MAXMP3BUFFER),E.h_ptr=E.w_ptr=0,E.header[E.h_ptr].write_timing=0,d=-1,$=0,w=0}}return go=p,go}var bo,W0;function Eo(){if(W0)return bo;W0=1;var e=Et,t=e.System,r=e.VbrMode,a=e.ShortBlock,n=e.new_float,i=e.new_int_n,s=e.new_short_n,o=e.assert,l=em,c=am,f=ti,p=Em,_=Am,S=Nm,y=To(),I=ko,M=Gt();function g(){var h=un,b=this,w=128*1024;g.V9=410,g.V8=420,g.V7=430,g.V6=440,g.V5=450,g.V4=460,g.V3=470,g.V2=480,g.V1=490,g.V0=500,g.R3MIX=1e3,g.STANDARD=1001,g.EXTREME=1002,g.INSANE=1003,g.STANDARD_FAST=1004,g.EXTREME_FAST=1005,g.MEDIUM=1006,g.MEDIUM_FAST=1007;var d=16384+w;g.LAME_MAXMP3BUFFER=d;var $,R,N,U,q,W=new l,se,V,v;this.enc=new M,this.setModules=function(B,O,Re,Ne,Ze,je,Pe,Ce,Ve){$=B,R=O,N=Re,U=Ne,q=Ze,se=je,V=Ce,v=Ve,this.enc.setModules(R,W,U,se)};function L(){this.mask_adjust=0,this.mask_adjust_short=0,this.bo_l_weight=n(M.SBMAX_l),this.bo_s_weight=n(M.SBMAX_s)}function G(){this.lowerlimit=0}function X(B,O){this.lowpass=O}var K=4294479419;function J(B){var O;return B.class_id=K,O=B.internal_flags=new f,B.mode=h.NOT_SET,B.original=1,B.in_samplerate=44100,B.num_channels=2,B.num_samples=-1,B.bWriteVbrTag=!0,B.quality=-1,B.short_blocks=null,O.subblock_gain=-1,B.lowpassfreq=0,B.highpassfreq=0,B.lowpasswidth=-1,B.highpasswidth=-1,B.VBR=r.vbr_off,B.VBR_q=4,B.ATHcurve=-1,B.VBR_mean_bitrate_kbps=128,B.VBR_min_bitrate_kbps=0,B.VBR_max_bitrate_kbps=0,B.VBR_hard_min=0,O.VBR_min_bitrate=1,O.VBR_max_bitrate=13,B.quant_comp=-1,B.quant_comp_short=-1,B.msfix=-1,O.resample_ratio=1,O.OldValue[0]=180,O.OldValue[1]=180,O.CurrentStep[0]=4,O.CurrentStep[1]=4,O.masking_lower=1,O.nsPsy.attackthre=-1,O.nsPsy.attackthre_s=-1,B.scale=-1,B.athaa_type=-1,B.ATHtype=-1,B.athaa_loudapprox=-1,B.athaa_sensitivity=0,B.useTemporal=null,B.interChRatio=-1,O.mf_samples_to_encode=M.ENCDELAY+M.POSTDELAY,B.encoder_padding=0,O.mf_size=M.ENCDELAY-M.MDCTDELAY,B.findReplayGain=!1,B.decode_on_the_fly=!1,O.decode_on_the_fly=!1,O.findReplayGain=!1,O.findPeakSample=!1,O.RadioGain=0,O.AudiophileGain=0,O.noclipGainChange=0,O.noclipScale=-1,B.preset=0,B.write_id3tag_automatic=!0,0}this.lame_init=function(){var B=new c;return J(B),B.lame_allocated_gfp=1,B};function F(B){return B>1?0:B<=0?1:Math.cos(Math.PI/2*B)}this.nearestBitrateFullIndex=function(B){var O=[8,16,24,32,40,48,56,64,80,96,112,128,160,192,224,256,320],Re=0,Ne=0,Ze=0,je=0;je=O[16],Ze=16,Ne=O[16],Re=16;for(var Pe=0;Pe<16;Pe++)if(Math.max(B,O[Pe+1])!=B){je=O[Pe+1],Ze=Pe+1,Ne=O[Pe],Re=Pe;break}return je-B>B-Ne?Re:Ze};function E(B,O){var Re=44100;return O>=48e3?Re=48e3:O>=44100?Re=44100:O>=32e3?Re=32e3:O>=24e3?Re=24e3:O>=22050?Re=22050:O>=16e3?Re=16e3:O>=12e3?Re=12e3:O>=11025?Re=11025:O>=8e3&&(Re=8e3),B==-1?Re:(B<=15960&&(Re=44100),B<=15250&&(Re=32e3),B<=11220&&(Re=24e3),B<=9970&&(Re=22050),B<=7230&&(Re=16e3),B<=5420&&(Re=12e3),B<=4510&&(Re=11025),B<=3970&&(Re=8e3),O<Re?O>44100?48e3:O>32e3?44100:O>24e3?32e3:O>22050?24e3:O>16e3?22050:O>12e3?16e3:O>11025?12e3:O>8e3?11025:8e3:Re)}function x(B,O){switch(B){case 44100:return O.version=1,0;case 48e3:return O.version=1,1;case 32e3:return O.version=1,2;case 22050:return O.version=0,0;case 24e3:return O.version=0,1;case 16e3:return O.version=0,2;case 11025:return O.version=0,0;case 12e3:return O.version=0,1;case 8e3:return O.version=0,2;default:return O.version=0,-1}}function T(B,O,Re){Re<16e3&&(O=2);for(var Ne=I.bitrate_table[O][1],Ze=2;Ze<=14;Ze++)I.bitrate_table[O][Ze]>0&&Math.abs(I.bitrate_table[O][Ze]-B)<Math.abs(Ne-B)&&(Ne=I.bitrate_table[O][Ze]);return Ne}function k(B,O,Re){Re<16e3&&(O=2);for(var Ne=0;Ne<=14;Ne++)if(I.bitrate_table[O][Ne]>0&&I.bitrate_table[O][Ne]==B)return Ne;return-1}function z(B,O){var Re=[new X(8,2e3),new X(16,3700),new X(24,3900),new X(32,5500),new X(40,7e3),new X(48,7500),new X(56,1e4),new X(64,11e3),new X(80,13500),new X(96,15100),new X(112,15600),new X(128,17e3),new X(160,17500),new X(192,18600),new X(224,19400),new X(256,19700),new X(320,20500)],Ne=b.nearestBitrateFullIndex(O);B.lowerlimit=Re[Ne].lowpass}function te(B){var O=B.internal_flags,Re=32,Ne=-1;if(O.lowpass1>0){for(var Ze=999,je=0;je<=31;je++){var Pe=je/31;Pe>=O.lowpass2&&(Re=Math.min(Re,je)),O.lowpass1<Pe&&Pe<O.lowpass2&&(Ze=Math.min(Ze,je))}Ze==999?O.lowpass1=(Re-.75)/31:O.lowpass1=(Ze-.75)/31,O.lowpass2=Re/31}if(O.highpass2>0&&O.highpass2<.9*(.75/31)&&(O.highpass1=0,O.highpass2=0,t.err.println(`Warning: highpass filter disabled.  highpass frequency too small
`)),O.highpass2>0){for(var Ce=-1,je=0;je<=31;je++){var Pe=je/31;Pe<=O.highpass1&&(Ne=Math.max(Ne,je)),O.highpass1<Pe&&Pe<O.highpass2&&(Ce=Math.max(Ce,je))}O.highpass1=Ne/31,Ce==-1?O.highpass2=(Ne+.75)/31:O.highpass2=(Ce+.75)/31}for(var je=0;je<32;je++){var Ve,Le,Pe=je/31;O.highpass2>O.highpass1?Ve=F((O.highpass2-Pe)/(O.highpass2-O.highpass1+1e-20)):Ve=1,O.lowpass2>O.lowpass1?Le=F((Pe-O.lowpass1)/(O.lowpass2-O.lowpass1+1e-20)):Le=1,O.amp_filter[je]=Ve*Le}}function le(B){var O=B.internal_flags;switch(B.quality){default:case 9:O.psymodel=0,O.noise_shaping=0,O.noise_shaping_amp=0,O.noise_shaping_stop=0,O.use_best_huffman=0,O.full_outer_loop=0;break;case 8:B.quality=7;case 7:O.psymodel=1,O.noise_shaping=0,O.noise_shaping_amp=0,O.noise_shaping_stop=0,O.use_best_huffman=0,O.full_outer_loop=0;break;case 6:O.psymodel=1,O.noise_shaping==0&&(O.noise_shaping=1),O.noise_shaping_amp=0,O.noise_shaping_stop=0,O.subblock_gain==-1&&(O.subblock_gain=1),O.use_best_huffman=0,O.full_outer_loop=0;break;case 5:O.psymodel=1,O.noise_shaping==0&&(O.noise_shaping=1),O.noise_shaping_amp=0,O.noise_shaping_stop=0,O.subblock_gain==-1&&(O.subblock_gain=1),O.use_best_huffman=0,O.full_outer_loop=0;break;case 4:O.psymodel=1,O.noise_shaping==0&&(O.noise_shaping=1),O.noise_shaping_amp=0,O.noise_shaping_stop=0,O.subblock_gain==-1&&(O.subblock_gain=1),O.use_best_huffman=1,O.full_outer_loop=0;break;case 3:O.psymodel=1,O.noise_shaping==0&&(O.noise_shaping=1),O.noise_shaping_amp=1,O.noise_shaping_stop=1,O.subblock_gain==-1&&(O.subblock_gain=1),O.use_best_huffman=1,O.full_outer_loop=0;break;case 2:O.psymodel=1,O.noise_shaping==0&&(O.noise_shaping=1),O.substep_shaping==0&&(O.substep_shaping=2),O.noise_shaping_amp=1,O.noise_shaping_stop=1,O.subblock_gain==-1&&(O.subblock_gain=1),O.use_best_huffman=1,O.full_outer_loop=0;break;case 1:O.psymodel=1,O.noise_shaping==0&&(O.noise_shaping=1),O.substep_shaping==0&&(O.substep_shaping=2),O.noise_shaping_amp=2,O.noise_shaping_stop=1,O.subblock_gain==-1&&(O.subblock_gain=1),O.use_best_huffman=1,O.full_outer_loop=0;break;case 0:O.psymodel=1,O.noise_shaping==0&&(O.noise_shaping=1),O.substep_shaping==0&&(O.substep_shaping=2),O.noise_shaping_amp=2,O.noise_shaping_stop=1,O.subblock_gain==-1&&(O.subblock_gain=1),O.use_best_huffman=1,O.full_outer_loop=0;break}}function Z(B){var O=B.internal_flags;B.frameNum=0,B.write_id3tag_automatic&&V.id3tag_write_v2(B),O.bitrate_stereoMode_Hist=i([16,5]),O.bitrate_blockType_Hist=i([16,6]),O.PeakSample=0,B.bWriteVbrTag&&se.InitVbrTag(B)}this.lame_init_params=function(B){var O=B.internal_flags;if(O.Class_ID=0,O.ATH==null&&(O.ATH=new p),O.PSY==null&&(O.PSY=new L),O.rgdata==null&&(O.rgdata=new _),O.channels_in=B.num_channels,O.channels_in==1&&(B.mode=h.MONO),O.channels_out=B.mode==h.MONO?1:2,O.mode_ext=M.MPG_MD_MS_LR,B.mode==h.MONO&&(B.force_ms=!1),B.VBR==r.vbr_off&&B.VBR_mean_bitrate_kbps!=128&&B.brate==0&&(B.brate=B.VBR_mean_bitrate_kbps),B.VBR==r.vbr_off||B.VBR==r.vbr_mtrh||B.VBR==r.vbr_mt||(B.free_format=!1),B.VBR==r.vbr_off&&B.brate==0&&y.EQ(B.compression_ratio,0)&&(B.compression_ratio=11.025),B.VBR==r.vbr_off&&B.compression_ratio>0&&(B.out_samplerate==0&&(B.out_samplerate=map2MP3Frequency(int(.97*B.in_samplerate))),B.brate=0|B.out_samplerate*16*O.channels_out/(1e3*B.compression_ratio),O.samplerate_index=x(B.out_samplerate,B),B.free_format||(B.brate=T(B.brate,B.version,B.out_samplerate))),B.out_samplerate!=0&&(B.out_samplerate<16e3?(B.VBR_mean_bitrate_kbps=Math.max(B.VBR_mean_bitrate_kbps,8),B.VBR_mean_bitrate_kbps=Math.min(B.VBR_mean_bitrate_kbps,64)):B.out_samplerate<32e3?(B.VBR_mean_bitrate_kbps=Math.max(B.VBR_mean_bitrate_kbps,8),B.VBR_mean_bitrate_kbps=Math.min(B.VBR_mean_bitrate_kbps,160)):(B.VBR_mean_bitrate_kbps=Math.max(B.VBR_mean_bitrate_kbps,32),B.VBR_mean_bitrate_kbps=Math.min(B.VBR_mean_bitrate_kbps,320))),B.lowpassfreq==0){var Re=16e3;switch(B.VBR){case r.vbr_off:{var Ne=new G;z(Ne,B.brate),Re=Ne.lowerlimit;break}case r.vbr_abr:{var Ne=new G;z(Ne,B.VBR_mean_bitrate_kbps),Re=Ne.lowerlimit;break}case r.vbr_rh:{var Ze=[19500,19e3,18600,18e3,17500,16e3,15600,14900,12500,1e4,3950];if(0<=B.VBR_q&&B.VBR_q<=9){var je=Ze[B.VBR_q],Pe=Ze[B.VBR_q+1],Ce=B.VBR_q_frac;Re=linear_int(je,Pe,Ce)}else Re=19500;break}default:{var Ze=[19500,19e3,18500,18e3,17500,16500,15500,14500,12500,9500,3950];if(0<=B.VBR_q&&B.VBR_q<=9){var je=Ze[B.VBR_q],Pe=Ze[B.VBR_q+1],Ce=B.VBR_q_frac;Re=linear_int(je,Pe,Ce)}else Re=19500}}B.mode==h.MONO&&(B.VBR==r.vbr_off||B.VBR==r.vbr_abr)&&(Re*=1.5),B.lowpassfreq=Re|0}if(B.out_samplerate==0&&(2*B.lowpassfreq>B.in_samplerate&&(B.lowpassfreq=B.in_samplerate/2),B.out_samplerate=E(B.lowpassfreq|0,B.in_samplerate)),B.lowpassfreq=Math.min(20500,B.lowpassfreq),B.lowpassfreq=Math.min(B.out_samplerate/2,B.lowpassfreq),B.VBR==r.vbr_off&&(B.compression_ratio=B.out_samplerate*16*O.channels_out/(1e3*B.brate)),B.VBR==r.vbr_abr&&(B.compression_ratio=B.out_samplerate*16*O.channels_out/(1e3*B.VBR_mean_bitrate_kbps)),B.bWriteVbrTag||(B.findReplayGain=!1,B.decode_on_the_fly=!1,O.findPeakSample=!1),O.findReplayGain=B.findReplayGain,O.decode_on_the_fly=B.decode_on_the_fly,O.decode_on_the_fly&&(O.findPeakSample=!0),O.findReplayGain&&$.InitGainAnalysis(O.rgdata,B.out_samplerate)==GainAnalysis.INIT_GAIN_ANALYSIS_ERROR)return B.internal_flags=null,-6;switch(O.decode_on_the_fly&&!B.decode_only&&(O.hip!=null&&v.hip_decode_exit(O.hip),O.hip=v.hip_decode_init()),O.mode_gr=B.out_samplerate<=24e3?1:2,B.framesize=576*O.mode_gr,B.encoder_delay=M.ENCDELAY,O.resample_ratio=B.in_samplerate/B.out_samplerate,B.VBR){case r.vbr_mt:case r.vbr_rh:case r.vbr_mtrh:{var Ve=[5.7,6.5,7.3,8.2,10,11.9,13,14,15,16.5];B.compression_ratio=Ve[B.VBR_q]}break;case r.vbr_abr:B.compression_ratio=B.out_samplerate*16*O.channels_out/(1e3*B.VBR_mean_bitrate_kbps);break;default:B.compression_ratio=B.out_samplerate*16*O.channels_out/(1e3*B.brate);break}if(B.mode==h.NOT_SET&&(B.mode=h.JOINT_STEREO),B.highpassfreq>0?(O.highpass1=2*B.highpassfreq,B.highpasswidth>=0?O.highpass2=2*(B.highpassfreq+B.highpasswidth):O.highpass2=2*B.highpassfreq,O.highpass1/=B.out_samplerate,O.highpass2/=B.out_samplerate):(O.highpass1=0,O.highpass2=0),B.lowpassfreq>0?(O.lowpass2=2*B.lowpassfreq,B.lowpasswidth>=0?(O.lowpass1=2*(B.lowpassfreq-B.lowpasswidth),O.lowpass1<0&&(O.lowpass1=0)):O.lowpass1=2*B.lowpassfreq,O.lowpass1/=B.out_samplerate,O.lowpass2/=B.out_samplerate):(O.lowpass1=0,O.lowpass2=0),te(B),O.samplerate_index=x(B.out_samplerate,B),O.samplerate_index<0)return B.internal_flags=null,-1;if(B.VBR==r.vbr_off){if(B.free_format)O.bitrate_index=0;else if(B.brate=T(B.brate,B.version,B.out_samplerate),O.bitrate_index=k(B.brate,B.version,B.out_samplerate),O.bitrate_index<=0)return B.internal_flags=null,-1}else O.bitrate_index=1;B.analysis&&(B.bWriteVbrTag=!1),O.pinfo!=null&&(B.bWriteVbrTag=!1),R.init_bit_stream_w(O);for(var Le=O.samplerate_index+3*B.version+6*(B.out_samplerate<16e3?1:0),Te=0;Te<M.SBMAX_l+1;Te++)O.scalefac_band.l[Te]=U.sfBandIndex[Le].l[Te];for(var Te=0;Te<M.PSFB21+1;Te++){var lt=(O.scalefac_band.l[22]-O.scalefac_band.l[21])/M.PSFB21,wt=O.scalefac_band.l[21]+Te*lt;O.scalefac_band.psfb21[Te]=wt}O.scalefac_band.psfb21[M.PSFB21]=576;for(var Te=0;Te<M.SBMAX_s+1;Te++)O.scalefac_band.s[Te]=U.sfBandIndex[Le].s[Te];for(var Te=0;Te<M.PSFB12+1;Te++){var lt=(O.scalefac_band.s[13]-O.scalefac_band.s[12])/M.PSFB12,wt=O.scalefac_band.s[12]+Te*lt;O.scalefac_band.psfb12[Te]=wt}O.scalefac_band.psfb12[M.PSFB12]=192,B.version==1?O.sideinfo_len=O.channels_out==1?21:36:O.sideinfo_len=O.channels_out==1?13:21,B.error_protection&&(O.sideinfo_len+=2),Z(B),O.Class_ID=K;{var st;for(st=0;st<19;st++)O.nsPsy.pefirbuf[st]=700*O.mode_gr*O.channels_out;B.ATHtype==-1&&(B.ATHtype=4)}switch(o(B.VBR_q<=9),o(B.VBR_q>=0),B.VBR){case r.vbr_mt:B.VBR=r.vbr_mtrh;case r.vbr_mtrh:{B.useTemporal==null&&(B.useTemporal=!1),N.apply_preset(B,500-B.VBR_q*10,0),B.quality<0&&(B.quality=LAME_DEFAULT_QUALITY),B.quality<5&&(B.quality=0),B.quality>5&&(B.quality=5),O.PSY.mask_adjust=B.maskingadjust,O.PSY.mask_adjust_short=B.maskingadjust_short,B.experimentalY?O.sfb21_extra=!1:O.sfb21_extra=B.out_samplerate>44e3,O.iteration_loop=new VBRNewIterationLoop(q);break}case r.vbr_rh:{N.apply_preset(B,500-B.VBR_q*10,0),O.PSY.mask_adjust=B.maskingadjust,O.PSY.mask_adjust_short=B.maskingadjust_short,B.experimentalY?O.sfb21_extra=!1:O.sfb21_extra=B.out_samplerate>44e3,B.quality>6&&(B.quality=6),B.quality<0&&(B.quality=LAME_DEFAULT_QUALITY),O.iteration_loop=new VBROldIterationLoop(q);break}default:{var D;O.sfb21_extra=!1,B.quality<0&&(B.quality=LAME_DEFAULT_QUALITY),D=B.VBR,D==r.vbr_off&&(B.VBR_mean_bitrate_kbps=B.brate),N.apply_preset(B,B.VBR_mean_bitrate_kbps,0),B.VBR=D,O.PSY.mask_adjust=B.maskingadjust,O.PSY.mask_adjust_short=B.maskingadjust_short,D==r.vbr_off?O.iteration_loop=new S(q):O.iteration_loop=new ABRIterationLoop(q);break}}if(o(B.scale>=0),B.VBR!=r.vbr_off){if(O.VBR_min_bitrate=1,O.VBR_max_bitrate=14,B.out_samplerate<16e3&&(O.VBR_max_bitrate=8),B.VBR_min_bitrate_kbps!=0&&(B.VBR_min_bitrate_kbps=T(B.VBR_min_bitrate_kbps,B.version,B.out_samplerate),O.VBR_min_bitrate=k(B.VBR_min_bitrate_kbps,B.version,B.out_samplerate),O.VBR_min_bitrate<0)||B.VBR_max_bitrate_kbps!=0&&(B.VBR_max_bitrate_kbps=T(B.VBR_max_bitrate_kbps,B.version,B.out_samplerate),O.VBR_max_bitrate=k(B.VBR_max_bitrate_kbps,B.version,B.out_samplerate),O.VBR_max_bitrate<0))return-1;B.VBR_min_bitrate_kbps=I.bitrate_table[B.version][O.VBR_min_bitrate],B.VBR_max_bitrate_kbps=I.bitrate_table[B.version][O.VBR_max_bitrate],B.VBR_mean_bitrate_kbps=Math.min(I.bitrate_table[B.version][O.VBR_max_bitrate],B.VBR_mean_bitrate_kbps),B.VBR_mean_bitrate_kbps=Math.max(I.bitrate_table[B.version][O.VBR_min_bitrate],B.VBR_mean_bitrate_kbps)}return B.tune&&(O.PSY.mask_adjust+=B.tune_value_a,O.PSY.mask_adjust_short+=B.tune_value_a),le(B),o(B.scale>=0),B.athaa_type<0?O.ATH.useAdjust=3:O.ATH.useAdjust=B.athaa_type,O.ATH.aaSensitivityP=Math.pow(10,B.athaa_sensitivity/-10),B.short_blocks==null&&(B.short_blocks=a.short_block_allowed),B.short_blocks==a.short_block_allowed&&(B.mode==h.JOINT_STEREO||B.mode==h.STEREO)&&(B.short_blocks=a.short_block_coupled),B.quant_comp<0&&(B.quant_comp=1),B.quant_comp_short<0&&(B.quant_comp_short=0),B.msfix<0&&(B.msfix=0),B.exp_nspsytune=B.exp_nspsytune|1,B.internal_flags.nsPsy.attackthre<0&&(B.internal_flags.nsPsy.attackthre=l.NSATTACKTHRE),B.internal_flags.nsPsy.attackthre_s<0&&(B.internal_flags.nsPsy.attackthre_s=l.NSATTACKTHRE_S),o(B.scale>=0),B.scale<0&&(B.scale=1),B.ATHtype<0&&(B.ATHtype=4),B.ATHcurve<0&&(B.ATHcurve=4),B.athaa_loudapprox<0&&(B.athaa_loudapprox=2),B.interChRatio<0&&(B.interChRatio=0),B.useTemporal==null&&(B.useTemporal=!0),O.slot_lag=O.frac_SpF=0,B.VBR==r.vbr_off&&(O.slot_lag=O.frac_SpF=(B.version+1)*72e3*B.brate%B.out_samplerate|0),U.iteration_init(B),W.psymodel_init(B),o(B.scale>=0),0};function ee(B,O){(B.in_buffer_0==null||B.in_buffer_nsamples<O)&&(B.in_buffer_0=n(O),B.in_buffer_1=n(O),B.in_buffer_nsamples=O)}this.lame_encode_flush=function(B,O,Re,Ne){var Ze=B.internal_flags,je=s([2,1152]),Pe=0,Ce,Ve,Le,Te,lt=Ze.mf_samples_to_encode-M.POSTDELAY,wt=_e(B);if(Ze.mf_samples_to_encode<1)return 0;for(Ce=0,B.in_samplerate!=B.out_samplerate&&(lt+=16*B.out_samplerate/B.in_samplerate),Le=B.framesize-lt%B.framesize,Le<576&&(Le+=B.framesize),B.encoder_padding=Le,Te=(lt+Le)/B.framesize;Te>0&&Pe>=0;){var st=wt-Ze.mf_size,D=B.frameNum;st*=B.in_samplerate,st/=B.out_samplerate,st>1152&&(st=1152),st<1&&(st=1),Ve=Ne-Ce,Ne==0&&(Ve=0),Pe=this.lame_encode_buffer(B,je[0],je[1],st,O,Re,Ve),Re+=Pe,Ce+=Pe,Te-=D!=B.frameNum?1:0}if(Ze.mf_samples_to_encode=0,Pe<0||(Ve=Ne-Ce,Ne==0&&(Ve=0),R.flush_bitstream(B),Pe=R.copy_buffer(Ze,O,Re,Ve,1),Pe<0))return Pe;if(Re+=Pe,Ce+=Pe,Ve=Ne-Ce,Ne==0&&(Ve=0),B.write_id3tag_automatic){if(V.id3tag_write_v1(B),Pe=R.copy_buffer(Ze,O,Re,Ve,0),Pe<0)return Pe;Ce+=Pe}return Ce},this.lame_encode_buffer=function(B,O,Re,Ne,Ze,je,Pe){var Ce=B.internal_flags,Ve=[null,null];if(Ce.Class_ID!=K)return-3;if(Ne==0)return 0;ee(Ce,Ne),Ve[0]=Ce.in_buffer_0,Ve[1]=Ce.in_buffer_1;for(var Le=0;Le<Ne;Le++)Ve[0][Le]=O[Le],Ce.channels_in>1&&(Ve[1][Le]=Re[Le]);return ye(B,Ve[0],Ve[1],Ne,Ze,je,Pe)};function _e(B){var O=M.BLKSIZE+B.framesize-M.FFTOFFSET;return O=Math.max(O,512+B.framesize-32),O}function ye(B,O,Re,Ne,Ze,je,Pe){var Ce=B.internal_flags,Ve=0,Le,Te,lt,wt,st,D=[null,null],P=[null,null];if(Ce.Class_ID!=K)return-3;if(Ne==0)return 0;if(st=R.copy_buffer(Ce,Ze,je,Pe,0),st<0)return st;if(je+=st,Ve+=st,P[0]=O,P[1]=Re,y.NEQ(B.scale,0)&&y.NEQ(B.scale,1))for(Te=0;Te<Ne;++Te)P[0][Te]*=B.scale,Ce.channels_out==2&&(P[1][Te]*=B.scale);if(y.NEQ(B.scale_left,0)&&y.NEQ(B.scale_left,1))for(Te=0;Te<Ne;++Te)P[0][Te]*=B.scale_left;if(y.NEQ(B.scale_right,0)&&y.NEQ(B.scale_right,1))for(Te=0;Te<Ne;++Te)P[1][Te]*=B.scale_right;if(B.num_channels==2&&Ce.channels_out==1)for(Te=0;Te<Ne;++Te)P[0][Te]=.5*(P[0][Te]+P[1][Te]),P[1][Te]=0;wt=_e(B),D[0]=Ce.mfbuf[0],D[1]=Ce.mfbuf[1];for(var Y=0;Ne>0;){var Q=[null,null],ie=0,j=0;Q[0]=P[0],Q[1]=P[1];var ae=new ze;if(Ft(B,D,Q,Y,Ne,ae),ie=ae.n_in,j=ae.n_out,Ce.findReplayGain&&!Ce.decode_on_the_fly&&$.AnalyzeSamples(Ce.rgdata,D[0],Ce.mf_size,D[1],Ce.mf_size,j,Ce.channels_out)==GainAnalysis.GAIN_ANALYSIS_ERROR)return-6;if(Ne-=ie,Y+=ie,Ce.channels_out==2,Ce.mf_size+=j,o(Ce.mf_size<=f.MFSIZE),Ce.mf_samples_to_encode<1&&(Ce.mf_samples_to_encode=M.ENCDELAY+M.POSTDELAY),Ce.mf_samples_to_encode+=j,Ce.mf_size>=wt){var oe=Pe-Ve;if(Pe==0&&(oe=0),Le=Ie(B,D[0],D[1],Ze,je,oe),Le<0)return Le;for(je+=Le,Ve+=Le,Ce.mf_size-=B.framesize,Ce.mf_samples_to_encode-=B.framesize,lt=0;lt<Ce.channels_out;lt++)for(Te=0;Te<Ce.mf_size;Te++)D[lt][Te]=D[lt][Te+B.framesize]}}return Ve}function Ie(B,O,Re,Ne,Ze,je){var Pe=b.enc.lame_encode_mp3_frame(B,O,Re,Ne,Ze,je);return B.frameNum++,Pe}function ze(){this.n_in=0,this.n_out=0}function Be(){this.num_used=0}function Ae(B,O){return O!=0?Ae(O,B%O):B}function qe(B,O,Re){var Ne=Math.PI*O;B/=Re,B<0&&(B=0),B>1&&(B=1);var Ze=B-.5,je=.42-.5*Math.cos(2*B*Math.PI)+.08*Math.cos(4*B*Math.PI);return Math.abs(Ze)<1e-9?Ne/Math.PI:je*Math.sin(Re*Ne*Ze)/(Math.PI*Re*Ze)}function ut(B,O,Re,Ne,Ze,je,Pe,Ce,Ve){var Le=B.internal_flags,Te,lt=0,wt,st=B.out_samplerate/Ae(B.out_samplerate,B.in_samplerate);st>f.BPC&&(st=f.BPC);var D=Math.abs(Le.resample_ratio-Math.floor(.5+Le.resample_ratio))<1e-4?1:0,P=1/Le.resample_ratio;P>1&&(P=1);var Y=31;Y%2==0&&--Y,Y+=D;var Q=Y+1;if(Le.fill_buffer_resample_init==0){for(Le.inbuf_old[0]=n(Q),Le.inbuf_old[1]=n(Q),Te=0;Te<=2*st;++Te)Le.blackfilt[Te]=n(Q);for(Le.itime[0]=0,Le.itime[1]=0,lt=0;lt<=2*st;lt++){var ie=0,j=(lt-st)/(2*st);for(Te=0;Te<=Y;Te++)ie+=Le.blackfilt[lt][Te]=qe(Te-j,P,Y);for(Te=0;Te<=Y;Te++)Le.blackfilt[lt][Te]/=ie}Le.fill_buffer_resample_init=1}var ae=Le.inbuf_old[Ve];for(wt=0;wt<Ne;wt++){var oe,ne;if(oe=wt*Le.resample_ratio,lt=0|Math.floor(oe-Le.itime[Ve]),Y+lt-Y/2>=Pe)break;var j=oe-Le.itime[Ve]-(lt+.5*(Y%2));ne=0|Math.floor(j*2*st+st+.5);var ce=0;for(Te=0;Te<=Y;++Te){var ue=0|Te+lt-Y/2,fe;fe=ue<0?ae[Q+ue]:Ze[je+ue],ce+=fe*Le.blackfilt[ne][Te]}O[Re+wt]=ce}if(Ce.num_used=Math.min(Pe,Y+lt-Y/2),Le.itime[Ve]+=Ce.num_used-wt*Le.resample_ratio,Ce.num_used>=Q)for(Te=0;Te<Q;Te++)ae[Te]=Ze[je+Ce.num_used+Te-Q];else{var ke=Q-Ce.num_used;for(Te=0;Te<ke;++Te)ae[Te]=ae[Te+Ce.num_used];for(lt=0;Te<Q;++Te,++lt)ae[Te]=Ze[je+lt];o(lt==Ce.num_used)}return wt}function Ft(B,O,Re,Ne,Ze,je){var Pe=B.internal_flags;if(Pe.resample_ratio<.9999||Pe.resample_ratio>1.0001)for(var Ce=0;Ce<Pe.channels_out;Ce++){var Ve=new Be;je.n_out=ut(B,O[Ce],Pe.mf_size,B.framesize,Re[Ce],Ne,Ze,Ve,Ce),je.n_in=Ve.num_used}else{je.n_out=Math.min(B.framesize,Ze),je.n_in=je.n_out;for(var Le=0;Le<je.n_out;++Le)O[0][Pe.mf_size+Le]=Re[0][Ne+Le],Pe.channels_out==2&&(O[1][Pe.mf_size+Le]=Re[1][Ne+Le])}}}return bo=g,bo}var Dm=Et,kr=Dm.VbrMode;function Pm(){var e=Eo();function t(f,p,_,S,y,I,M,g,h,b,w,d,$,R,N){this.vbr_q=f,this.quant_comp=p,this.quant_comp_s=_,this.expY=S,this.st_lrm=y,this.st_s=I,this.masking_adj=M,this.masking_adj_short=g,this.ath_lower=h,this.ath_curve=b,this.ath_sensitivity=w,this.interch=d,this.safejoint=$,this.sfb21mod=R,this.msfix=N}function r(f,p,_,S,y,I,M,g,h,b,w,d,$,R){this.quant_comp=p,this.quant_comp_s=_,this.safejoint=S,this.nsmsfix=y,this.st_lrm=I,this.st_s=M,this.nsbass=g,this.scale=h,this.masking_adj=b,this.ath_lower=w,this.ath_curve=d,this.interch=$,this.sfscale=R}var a;this.setModules=function(f){a=f};var n=[new t(0,9,9,0,5.2,125,-4.2,-6.3,4.8,1,0,0,2,21,.97),new t(1,9,9,0,5.3,125,-3.6,-5.6,4.5,1.5,0,0,2,21,1.35),new t(2,9,9,0,5.6,125,-2.2,-3.5,2.8,2,0,0,2,21,1.49),new t(3,9,9,1,5.8,130,-1.8,-2.8,2.6,3,-4,0,2,20,1.64),new t(4,9,9,1,6,135,-.7,-1.1,1.1,3.5,-8,0,2,0,1.79),new t(5,9,9,1,6.4,140,.5,.4,-7.5,4,-12,2e-4,0,0,1.95),new t(6,9,9,1,6.6,145,.67,.65,-14.7,6.5,-19,4e-4,0,0,2.3),new t(7,9,9,1,6.6,145,.8,.75,-19.7,8,-22,6e-4,0,0,2.7),new t(8,9,9,1,6.6,145,1.2,1.15,-27.5,10,-23,7e-4,0,0,0),new t(9,9,9,1,6.6,145,1.6,1.6,-36,11,-25,8e-4,0,0,0),new t(10,9,9,1,6.6,145,2,2,-36,12,-25,8e-4,0,0,0)],i=[new t(0,9,9,0,4.2,25,-7,-4,7.5,1,0,0,2,26,.97),new t(1,9,9,0,4.2,25,-5.6,-3.6,4.5,1.5,0,0,2,21,1.35),new t(2,9,9,0,4.2,25,-4.4,-1.8,2,2,0,0,2,18,1.49),new t(3,9,9,1,4.2,25,-3.4,-1.25,1.1,3,-4,0,2,15,1.64),new t(4,9,9,1,4.2,25,-2.2,.1,0,3.5,-8,0,2,0,1.79),new t(5,9,9,1,4.2,25,-1,1.65,-7.7,4,-12,2e-4,0,0,1.95),new t(6,9,9,1,4.2,25,-0,2.47,-7.7,6.5,-19,4e-4,0,0,2),new t(7,9,9,1,4.2,25,.5,2,-14.5,8,-22,6e-4,0,0,2),new t(8,9,9,1,4.2,25,1,2.4,-22,10,-23,7e-4,0,0,2),new t(9,9,9,1,4.2,25,1.5,2.95,-30,11,-25,8e-4,0,0,2),new t(10,9,9,1,4.2,25,2,2.95,-36,12,-30,8e-4,0,0,2)];function s(f,p,_){var S=f.VBR==kr.vbr_rh?n:i,y=f.VBR_q_frac,I=S[p],M=S[p+1],g=I;I.st_lrm=I.st_lrm+y*(M.st_lrm-I.st_lrm),I.st_s=I.st_s+y*(M.st_s-I.st_s),I.masking_adj=I.masking_adj+y*(M.masking_adj-I.masking_adj),I.masking_adj_short=I.masking_adj_short+y*(M.masking_adj_short-I.masking_adj_short),I.ath_lower=I.ath_lower+y*(M.ath_lower-I.ath_lower),I.ath_curve=I.ath_curve+y*(M.ath_curve-I.ath_curve),I.ath_sensitivity=I.ath_sensitivity+y*(M.ath_sensitivity-I.ath_sensitivity),I.interch=I.interch+y*(M.interch-I.interch),I.msfix=I.msfix+y*(M.msfix-I.msfix),c(f,g.vbr_q),_!=0?f.quant_comp=g.quant_comp:Math.abs(f.quant_comp- -1)>0||(f.quant_comp=g.quant_comp),_!=0?f.quant_comp_short=g.quant_comp_s:Math.abs(f.quant_comp_short- -1)>0||(f.quant_comp_short=g.quant_comp_s),g.expY!=0&&(f.experimentalY=g.expY!=0),_!=0?f.internal_flags.nsPsy.attackthre=g.st_lrm:Math.abs(f.internal_flags.nsPsy.attackthre- -1)>0||(f.internal_flags.nsPsy.attackthre=g.st_lrm),_!=0?f.internal_flags.nsPsy.attackthre_s=g.st_s:Math.abs(f.internal_flags.nsPsy.attackthre_s- -1)>0||(f.internal_flags.nsPsy.attackthre_s=g.st_s),_!=0?f.maskingadjust=g.masking_adj:Math.abs(f.maskingadjust-0)>0||(f.maskingadjust=g.masking_adj),_!=0?f.maskingadjust_short=g.masking_adj_short:Math.abs(f.maskingadjust_short-0)>0||(f.maskingadjust_short=g.masking_adj_short),_!=0?f.ATHlower=-g.ath_lower/10:Math.abs(-f.ATHlower*10-0)>0||(f.ATHlower=-g.ath_lower/10),_!=0?f.ATHcurve=g.ath_curve:Math.abs(f.ATHcurve- -1)>0||(f.ATHcurve=g.ath_curve),_!=0?f.athaa_sensitivity=g.ath_sensitivity:Math.abs(f.athaa_sensitivity- -1)>0||(f.athaa_sensitivity=g.ath_sensitivity),g.interch>0&&(_!=0?f.interChRatio=g.interch:Math.abs(f.interChRatio- -1)>0||(f.interChRatio=g.interch)),g.safejoint>0&&(f.exp_nspsytune=f.exp_nspsytune|g.safejoint),g.sfb21mod>0&&(f.exp_nspsytune=f.exp_nspsytune|g.sfb21mod<<20),_!=0?f.msfix=g.msfix:Math.abs(f.msfix- -1)>0||(f.msfix=g.msfix),_==0&&(f.VBR_q=p,f.VBR_q_frac=y)}var o=[new r(8,9,9,0,0,6.6,145,0,.95,0,-30,11,.0012,1),new r(16,9,9,0,0,6.6,145,0,.95,0,-25,11,.001,1),new r(24,9,9,0,0,6.6,145,0,.95,0,-20,11,.001,1),new r(32,9,9,0,0,6.6,145,0,.95,0,-15,11,.001,1),new r(40,9,9,0,0,6.6,145,0,.95,0,-10,11,9e-4,1),new r(48,9,9,0,0,6.6,145,0,.95,0,-10,11,9e-4,1),new r(56,9,9,0,0,6.6,145,0,.95,0,-6,11,8e-4,1),new r(64,9,9,0,0,6.6,145,0,.95,0,-2,11,8e-4,1),new r(80,9,9,0,0,6.6,145,0,.95,0,0,8,7e-4,1),new r(96,9,9,0,2.5,6.6,145,0,.95,0,1,5.5,6e-4,1),new r(112,9,9,0,2.25,6.6,145,0,.95,0,2,4.5,5e-4,1),new r(128,9,9,0,1.95,6.4,140,0,.95,0,3,4,2e-4,1),new r(160,9,9,1,1.79,6,135,0,.95,-2,5,3.5,0,1),new r(192,9,9,1,1.49,5.6,125,0,.97,-4,7,3,0,0),new r(224,9,9,1,1.25,5.2,125,0,.98,-6,9,2,0,0),new r(256,9,9,1,.97,5.2,125,0,1,-8,10,1,0,0),new r(320,9,9,1,.9,5.2,125,0,1,-10,12,0,0,0)];function l(f,p,_){var S=p,y=a.nearestBitrateFullIndex(p);if(f.VBR=kr.vbr_abr,f.VBR_mean_bitrate_kbps=S,f.VBR_mean_bitrate_kbps=Math.min(f.VBR_mean_bitrate_kbps,320),f.VBR_mean_bitrate_kbps=Math.max(f.VBR_mean_bitrate_kbps,8),f.brate=f.VBR_mean_bitrate_kbps,f.VBR_mean_bitrate_kbps>320&&(f.disable_reservoir=!0),o[y].safejoint>0&&(f.exp_nspsytune=f.exp_nspsytune|2),o[y].sfscale>0&&(f.internal_flags.noise_shaping=2),Math.abs(o[y].nsbass)>0){var I=int(o[y].nsbass*4);I<0&&(I+=64),f.exp_nspsytune=f.exp_nspsytune|I<<2}return _!=0?f.quant_comp=o[y].quant_comp:Math.abs(f.quant_comp- -1)>0||(f.quant_comp=o[y].quant_comp),_!=0?f.quant_comp_short=o[y].quant_comp_s:Math.abs(f.quant_comp_short- -1)>0||(f.quant_comp_short=o[y].quant_comp_s),_!=0?f.msfix=o[y].nsmsfix:Math.abs(f.msfix- -1)>0||(f.msfix=o[y].nsmsfix),_!=0?f.internal_flags.nsPsy.attackthre=o[y].st_lrm:Math.abs(f.internal_flags.nsPsy.attackthre- -1)>0||(f.internal_flags.nsPsy.attackthre=o[y].st_lrm),_!=0?f.internal_flags.nsPsy.attackthre_s=o[y].st_s:Math.abs(f.internal_flags.nsPsy.attackthre_s- -1)>0||(f.internal_flags.nsPsy.attackthre_s=o[y].st_s),_!=0?f.scale=o[y].scale:Math.abs(f.scale- -1)>0||(f.scale=o[y].scale),_!=0?f.maskingadjust=o[y].masking_adj:Math.abs(f.maskingadjust-0)>0||(f.maskingadjust=o[y].masking_adj),o[y].masking_adj>0?_!=0?f.maskingadjust_short=o[y].masking_adj*.9:Math.abs(f.maskingadjust_short-0)>0||(f.maskingadjust_short=o[y].masking_adj*.9):_!=0?f.maskingadjust_short=o[y].masking_adj*1.1:Math.abs(f.maskingadjust_short-0)>0||(f.maskingadjust_short=o[y].masking_adj*1.1),_!=0?f.ATHlower=-o[y].ath_lower/10:Math.abs(-f.ATHlower*10-0)>0||(f.ATHlower=-o[y].ath_lower/10),_!=0?f.ATHcurve=o[y].ath_curve:Math.abs(f.ATHcurve- -1)>0||(f.ATHcurve=o[y].ath_curve),_!=0?f.interChRatio=o[y].interch:Math.abs(f.interChRatio- -1)>0||(f.interChRatio=o[y].interch),p}this.apply_preset=function(f,p,_){switch(p){case e.R3MIX:{p=e.V3,f.VBR=kr.vbr_mtrh;break}case e.MEDIUM:{p=e.V4,f.VBR=kr.vbr_rh;break}case e.MEDIUM_FAST:{p=e.V4,f.VBR=kr.vbr_mtrh;break}case e.STANDARD:{p=e.V2,f.VBR=kr.vbr_rh;break}case e.STANDARD_FAST:{p=e.V2,f.VBR=kr.vbr_mtrh;break}case e.EXTREME:{p=e.V0,f.VBR=kr.vbr_rh;break}case e.EXTREME_FAST:{p=e.V0,f.VBR=kr.vbr_mtrh;break}case e.INSANE:return p=320,f.preset=p,l(f,p,_),f.VBR=kr.vbr_off,p}switch(f.preset=p,p){case e.V9:return s(f,9,_),p;case e.V8:return s(f,8,_),p;case e.V7:return s(f,7,_),p;case e.V6:return s(f,6,_),p;case e.V5:return s(f,5,_),p;case e.V4:return s(f,4,_),p;case e.V3:return s(f,3,_),p;case e.V2:return s(f,2,_),p;case e.V1:return s(f,1,_),p;case e.V0:return s(f,0,_),p}return 8<=p&&p<=320?l(f,p,_):(f.preset=0,p)};function c(f,p){var _=0;return 0>p&&(_=-1,p=0),9<p&&(_=-1,p=9),f.VBR_q=p,f.VBR_q_frac=0,_}}var Vm=Pm;function Lm(){this.setModules=function(e,t){}}var qm=Lm;function Hm(){this.over_noise=0,this.tot_noise=0,this.max_noise=0,this.over_count=0,this.over_SSD=0,this.bits=0}var Um=Hm,wh=Et,G0=wh.new_float,Wm=wh.new_int;function Gm(){this.global_gain=0,this.sfb_count1=0,this.step=Wm(39),this.noise=G0(39),this.noise_log=G0(39)}var Fm=Gm,Ba=Et,Hr=Ba.System,F0=Ba.VbrMode,yo=Ba.Util,Ia=Ba.Arrays,an=Ba.new_float,nn=Ba.assert,jm=qm,wo=Um,Xm=Fm,ht=Gt(),j0=$o,X0=ei;function Km(){var e;this.rv=null;var t;this.qupvt=null;var r,a=new jm,n;this.setModules=function(g,h,b,w){e=g,t=h,this.rv=h,r=b,this.qupvt=b,n=w,a.setModules(r,n)},this.ms_convert=function(g,h){for(var b=0;b<576;++b){var w=g.tt[h][0].xr[b],d=g.tt[h][1].xr[b];g.tt[h][0].xr[b]=(w+d)*(yo.SQRT2*.5),g.tt[h][1].xr[b]=(w-d)*(yo.SQRT2*.5)}};function i(g,h,b,w){w=0;for(var d=0;d<=b;++d){var $=Math.abs(g.xr[d]);w+=$,h[d]=Math.sqrt($*Math.sqrt($)),h[d]>g.xrpow_max&&(g.xrpow_max=h[d])}return w}this.init_xrpow=function(g,h,b){var w=0,d=0|h.max_nonzero_coeff;if(h.xrpow_max=0,Ia.fill(b,d,576,0),w=i(h,b,d,w),w>1e-20){var $=0;g.substep_shaping&2&&($=1);for(var R=0;R<h.psymax;R++)g.pseudohalf[R]=$;return!0}return Ia.fill(h.l3_enc,0,576,0),!1};function s(g,h){var b=g.ATH,w=h.xr;if(h.block_type!=ht.SHORT_TYPE)for(var d=!1,$=ht.PSFB21-1;$>=0&&!d;$--){var R=g.scalefac_band.psfb21[$],N=g.scalefac_band.psfb21[$+1],U=r.athAdjust(b.adjust,b.psfb21[$],b.floor);g.nsPsy.longfact[21]>1e-12&&(U*=g.nsPsy.longfact[21]);for(var q=N-1;q>=R;q--)if(Math.abs(w[q])<U)w[q]=0;else{d=!0;break}}else for(var W=0;W<3;W++)for(var d=!1,$=ht.PSFB12-1;$>=0&&!d;$--){var R=g.scalefac_band.s[12]*3+(g.scalefac_band.s[13]-g.scalefac_band.s[12])*W+(g.scalefac_band.psfb12[$]-g.scalefac_band.psfb12[0]),N=R+(g.scalefac_band.psfb12[$+1]-g.scalefac_band.psfb12[$]),se=r.athAdjust(b.adjust,b.psfb12[$],b.floor);g.nsPsy.shortfact[12]>1e-12&&(se*=g.nsPsy.shortfact[12]);for(var q=N-1;q>=R;q--)if(Math.abs(w[q])<se)w[q]=0;else{d=!0;break}}}this.init_outer_loop=function(g,h){h.part2_3_length=0,h.big_values=0,h.count1=0,h.global_gain=210,h.scalefac_compress=0,h.table_select[0]=0,h.table_select[1]=0,h.table_select[2]=0,h.subblock_gain[0]=0,h.subblock_gain[1]=0,h.subblock_gain[2]=0,h.subblock_gain[3]=0,h.region0_count=0,h.region1_count=0,h.preflag=0,h.scalefac_scale=0,h.count1table_select=0,h.part2_length=0,h.sfb_lmax=ht.SBPSY_l,h.sfb_smin=ht.SBPSY_s,h.psy_lmax=g.sfb21_extra?ht.SBMAX_l:ht.SBPSY_l,h.psymax=h.psy_lmax,h.sfbmax=h.sfb_lmax,h.sfbdivide=11;for(var b=0;b<ht.SBMAX_l;b++)h.width[b]=g.scalefac_band.l[b+1]-g.scalefac_band.l[b],h.window[b]=3;if(h.block_type==ht.SHORT_TYPE){var w=an(576);h.sfb_smin=0,h.sfb_lmax=0,h.mixed_block_flag!=0&&(h.sfb_smin=3,h.sfb_lmax=g.mode_gr*2+4),h.psymax=h.sfb_lmax+3*((g.sfb21_extra?ht.SBMAX_s:ht.SBPSY_s)-h.sfb_smin),h.sfbmax=h.sfb_lmax+3*(ht.SBPSY_s-h.sfb_smin),h.sfbdivide=h.sfbmax-18,h.psy_lmax=h.sfb_lmax;var d=g.scalefac_band.l[h.sfb_lmax];Hr.arraycopy(h.xr,0,w,0,576);for(var b=h.sfb_smin;b<ht.SBMAX_s;b++)for(var $=g.scalefac_band.s[b],R=g.scalefac_band.s[b+1],N=0;N<3;N++)for(var U=$;U<R;U++)h.xr[d++]=w[3*U+N];for(var q=h.sfb_lmax,b=h.sfb_smin;b<ht.SBMAX_s;b++)h.width[q]=h.width[q+1]=h.width[q+2]=g.scalefac_band.s[b+1]-g.scalefac_band.s[b],h.window[q]=0,h.window[q+1]=1,h.window[q+2]=2,q+=3}h.count1bits=0,h.sfb_partition_table=r.nr_of_sfb_block[0][0],h.slen[0]=0,h.slen[1]=0,h.slen[2]=0,h.slen[3]=0,h.max_nonzero_coeff=575,Ia.fill(h.scalefac,0),s(g,h)};function o(g){this.ordinal=g}o.BINSEARCH_NONE=new o(0),o.BINSEARCH_UP=new o(1),o.BINSEARCH_DOWN=new o(2);function l(g,h,b,w,d){var $,R=g.CurrentStep[w],N=!1,U=g.OldValue[w],q=o.BINSEARCH_NONE;for(h.global_gain=U,b-=h.part2_length;;){var W;if($=n.count_bits(g,d,h,null),R==1||$==b)break;$>b?(q==o.BINSEARCH_DOWN&&(N=!0),N&&(R/=2),q=o.BINSEARCH_UP,W=R):(q==o.BINSEARCH_UP&&(N=!0),N&&(R/=2),q=o.BINSEARCH_DOWN,W=-R),h.global_gain+=W,h.global_gain<0&&(h.global_gain=0,N=!0),h.global_gain>255&&(h.global_gain=255,N=!0)}for(nn(h.global_gain>=0),nn(h.global_gain<256);$>b&&h.global_gain<255;)h.global_gain++,$=n.count_bits(g,d,h,null);return g.CurrentStep[w]=U-h.global_gain>=4?4:2,g.OldValue[w]=h.global_gain,h.part2_3_length=$,$}this.trancate_smallspectrums=function(g,h,b,w){var d=an(X0.SFBMAX);if(!(!(g.substep_shaping&4)&&h.block_type==ht.SHORT_TYPE||g.substep_shaping&128)){r.calc_noise(h,b,d,new wo,null);for(var R=0;R<576;R++){var $=0;h.l3_enc[R]!=0&&($=Math.abs(h.xr[R])),w[R]=$}var R=0,N=8;h.block_type==ht.SHORT_TYPE&&(N=6);do{var U,q,W,se,V=h.width[N];if(R+=V,!(d[N]>=1)&&(Ia.sort(w,R-V,V),!BitStream.EQ(w[R-1],0))){U=(1-d[N])*b[N],q=0,se=0;do{var v;for(W=1;se+W<V&&!BitStream.NEQ(w[se+R-V],w[se+R+W-V]);W++);if(v=w[se+R-V]*w[se+R-V]*W,U<v){se!=0&&(q=w[se+R-V-1]);break}U-=v,se+=W}while(se<V);if(!BitStream.EQ(q,0))do Math.abs(h.xr[R-V])<=q&&(h.l3_enc[R-V]=0);while(--V>0)}}while(++N<h.psymax);h.part2_3_length=n.noquant_count_bits(g,h,null)}};function c(g){for(var h=0;h<g.sfbmax;h++)if(g.scalefac[h]+g.subblock_gain[g.window[h]]==0)return!1;return!0}function f(g){return yo.FAST_LOG10(.368+.632*g*g*g)}function p(g,h){for(var b=1e-37,w=0;w<h.psymax;w++)b+=f(g[w]);return Math.max(1e-20,b)}function _(g,h,b,w,d){var $;switch(g){default:case 9:{h.over_count>0?($=b.over_SSD<=h.over_SSD,b.over_SSD==h.over_SSD&&($=b.bits<h.bits)):$=b.max_noise<0&&b.max_noise*10+b.bits<=h.max_noise*10+h.bits;break}case 0:$=b.over_count<h.over_count||b.over_count==h.over_count&&b.over_noise<h.over_noise||b.over_count==h.over_count&&BitStream.EQ(b.over_noise,h.over_noise)&&b.tot_noise<h.tot_noise;break;case 8:b.max_noise=p(d,w);case 1:$=b.max_noise<h.max_noise;break;case 2:$=b.tot_noise<h.tot_noise;break;case 3:$=b.tot_noise<h.tot_noise&&b.max_noise<h.max_noise;break;case 4:$=b.max_noise<=0&&h.max_noise>.2||b.max_noise<=0&&h.max_noise<0&&h.max_noise>b.max_noise-.2&&b.tot_noise<h.tot_noise||b.max_noise<=0&&h.max_noise>0&&h.max_noise>b.max_noise-.2&&b.tot_noise<h.tot_noise+h.over_noise||b.max_noise>0&&h.max_noise>-.05&&h.max_noise>b.max_noise-.1&&b.tot_noise+b.over_noise<h.tot_noise+h.over_noise||b.max_noise>0&&h.max_noise>-.1&&h.max_noise>b.max_noise-.15&&b.tot_noise+b.over_noise+b.over_noise<h.tot_noise+h.over_noise+h.over_noise;break;case 5:$=b.over_noise<h.over_noise||BitStream.EQ(b.over_noise,h.over_noise)&&b.tot_noise<h.tot_noise;break;case 6:$=b.over_noise<h.over_noise||BitStream.EQ(b.over_noise,h.over_noise)&&(b.max_noise<h.max_noise||BitStream.EQ(b.max_noise,h.max_noise)&&b.tot_noise<=h.tot_noise);break;case 7:$=b.over_count<h.over_count||b.over_noise<h.over_noise;break}return h.over_count==0&&($=$&&b.bits<h.bits),$}function S(g,h,b,w,d){var $=g.internal_flags,R;h.scalefac_scale==0?R=1.2968395546510096:R=1.6817928305074292;for(var N=0,U=0;U<h.sfbmax;U++)N<b[U]&&(N=b[U]);var q=$.noise_shaping_amp;switch(q==3&&(d?q=2:q=1),q){case 2:break;case 1:N>1?N=Math.pow(N,.5):N*=.95;break;default:N>1?N=1:N*=.95;break}for(var W=0,U=0;U<h.sfbmax;U++){var se=h.width[U],V;if(W+=se,!(b[U]<N)){if($.substep_shaping&2&&($.pseudohalf[U]=$.pseudohalf[U]==0?1:0,$.pseudohalf[U]==0&&$.noise_shaping_amp==2))return;for(h.scalefac[U]++,V=-se;V<0;V++)w[W+V]*=R,w[W+V]>h.xrpow_max&&(h.xrpow_max=w[W+V]);if($.noise_shaping_amp==2)return}}}function y(g,h){for(var b=1.2968395546510096,w=0,d=0;d<g.sfbmax;d++){var $=g.width[d],R=g.scalefac[d];if(g.preflag!=0&&(R+=r.pretab[d]),w+=$,R&1){R++;for(var N=-$;N<0;N++)h[w+N]*=b,h[w+N]>g.xrpow_max&&(g.xrpow_max=h[w+N])}g.scalefac[d]=R>>1}g.preflag=0,g.scalefac_scale=1}function I(g,h,b){var w,d=h.scalefac;for(w=0;w<h.sfb_lmax;w++)if(d[w]>=16)return!0;for(var $=0;$<3;$++){var R=0,N=0;for(w=h.sfb_lmax+$;w<h.sfbdivide;w+=3)R<d[w]&&(R=d[w]);for(;w<h.sfbmax;w+=3)N<d[w]&&(N=d[w]);if(!(R<16&&N<8)){if(h.subblock_gain[$]>=7)return!0;h.subblock_gain[$]++;var U=g.scalefac_band.l[h.sfb_lmax];for(w=h.sfb_lmax+$;w<h.sfbmax;w+=3){var q,W=h.width[w],se=d[w];if(se=se-(4>>h.scalefac_scale),se>=0){d[w]=se,U+=W*3;continue}d[w]=0;{var V=210+(se<<h.scalefac_scale+1);q=r.IPOW20(V)}U+=W*($+1);for(var v=-W;v<0;v++)b[U+v]*=q,b[U+v]>h.xrpow_max&&(h.xrpow_max=b[U+v]);U+=W*(3-$-1)}{var q=r.IPOW20(202);U+=h.width[w]*($+1);for(var v=-h.width[w];v<0;v++)b[U+v]*=q,b[U+v]>h.xrpow_max&&(h.xrpow_max=b[U+v])}}}return!1}function M(g,h,b,w,d){var $=g.internal_flags;S(g,h,b,w,d);var R=c(h);return R?!1:($.mode_gr==2?R=n.scale_bitcount(h):R=n.scale_bitcount_lsf($,h),R?($.noise_shaping>1&&(Ia.fill($.pseudohalf,0),h.scalefac_scale==0?(y(h,w),R=!1):h.block_type==ht.SHORT_TYPE&&$.subblock_gain>0&&(R=I($,h,w)||c(h))),R||($.mode_gr==2?R=n.scale_bitcount(h):R=n.scale_bitcount_lsf($,h)),!R):!0)}this.outer_loop=function(g,h,b,w,d,$){var R=g.internal_flags,N=new j0,U=an(576),q=an(X0.SFBMAX),W=new wo,se,V=new Xm,v=9999999,L=!1,G=!1,X=0;if(l(R,h,$,d,w),R.noise_shaping==0)return 100;r.calc_noise(h,b,q,W,V),W.bits=h.part2_3_length,N.assign(h);var K=0;for(Hr.arraycopy(w,0,U,0,576);!L;){do{var J=new wo,F,E=255;if(R.substep_shaping&2?F=20:F=3,R.sfb21_extra&&(q[N.sfbmax]>1||N.block_type==ht.SHORT_TYPE&&(q[N.sfbmax+1]>1||q[N.sfbmax+2]>1))||!M(g,N,q,w,G))break;N.scalefac_scale!=0&&(E=254);var x=$-N.part2_length;if(x<=0)break;for(;(N.part2_3_length=n.count_bits(R,w,N,V))>x&&N.global_gain<=E;)N.global_gain++;if(N.global_gain>E)break;if(W.over_count==0){for(;(N.part2_3_length=n.count_bits(R,w,N,V))>v&&N.global_gain<=E;)N.global_gain++;if(N.global_gain>E)break}if(r.calc_noise(N,b,q,J,V),J.bits=N.part2_3_length,h.block_type!=ht.SHORT_TYPE?se=g.quant_comp:se=g.quant_comp_short,se=_(se,W,J,N,q)?1:0,se!=0)v=h.part2_3_length,W=J,h.assign(N),K=0,Hr.arraycopy(w,0,U,0,576);else if(R.full_outer_loop==0&&(++K>F&&W.over_count==0||R.noise_shaping_amp==3&&G&&K>30||R.noise_shaping_amp==3&&G&&N.global_gain-X>15))break}while(N.global_gain+N.scalefac_scale<255);R.noise_shaping_amp==3?G?L=!0:(N.assign(h),Hr.arraycopy(U,0,w,0,576),K=0,X=N.global_gain,G=!0):L=!0}return nn(h.global_gain+h.scalefac_scale<=255),g.VBR==F0.vbr_rh||g.VBR==F0.vbr_mtrh?Hr.arraycopy(U,0,w,0,576):R.substep_shaping&1&&trancate_smallspectrums(R,h,b,w),W.over_count},this.iteration_finish_one=function(g,h,b){var w=g.l3_side,d=w.tt[h][b];n.best_scalefac_store(g,h,b,w),g.use_best_huffman==1&&n.best_huffman_divide(g,d),t.ResvAdjust(g,d)},this.VBR_encode_granule=function(g,h,b,w,d,$,R){var N=g.internal_flags,U=new j0,q=an(576),W=R,se=R+1,V=(R+$)/2,v,L,G=0,X=N.sfb21_extra;nn(W<=LameInternalFlags.MAX_BITS_PER_CHANNEL),Ia.fill(U.l3_enc,0);do V>W-42?N.sfb21_extra=!1:N.sfb21_extra=X,L=outer_loop(g,h,b,w,d,V),L<=0?(G=1,se=h.part2_3_length,U.assign(h),Hr.arraycopy(w,0,q,0,576),R=se-32,v=R-$,V=(R+$)/2):($=V+32,v=R-$,V=(R+$)/2,G!=0&&(G=2,h.assign(U),Hr.arraycopy(q,0,w,0,576)));while(v>12);N.sfb21_extra=X,G==2&&Hr.arraycopy(U.l3_enc,0,h.l3_enc,0,576),nn(h.part2_3_length<=W)},this.get_framebits=function(g,h){var b=g.internal_flags;b.bitrate_index=b.VBR_min_bitrate;var w=e.getframebits(g);b.bitrate_index=1,w=e.getframebits(g);for(var d=1;d<=b.VBR_max_bitrate;d++){b.bitrate_index=d;var $=new MeanBits(w);h[d]=t.ResvFrameBegin(g,$),w=$.bits}},this.VBR_old_prepare=function(g,h,b,w,d,$,R,N,U){var q=g.internal_flags,W,se=0,V=1,v=0;q.bitrate_index=q.VBR_max_bitrate;var L=t.ResvFrameBegin(g,new MeanBits(0))/q.mode_gr;get_framebits(g,$);for(var G=0;G<q.mode_gr;G++){var X=r.on_pe(g,h,N[G],L,G,0);q.mode_ext==ht.MPG_MD_MS_LR&&(ms_convert(q.l3_side,G),r.reduce_side(N[G],b[G],L,X));for(var K=0;K<q.channels_out;++K){var J=q.l3_side.tt[G][K];J.block_type!=ht.SHORT_TYPE?(se=1.28/(1+Math.exp(3.5-h[G][K]/300))-.05,W=q.PSY.mask_adjust-se):(se=2.56/(1+Math.exp(3.5-h[G][K]/300))-.14,W=q.PSY.mask_adjust_short-se),q.masking_lower=Math.pow(10,W*.1),init_outer_loop(q,J),U[G][K]=r.calc_xmin(g,w[G][K],J,d[G][K]),U[G][K]!=0&&(V=0),R[G][K]=126,v+=N[G][K]}}for(var G=0;G<q.mode_gr;G++)for(var K=0;K<q.channels_out;K++)v>$[q.VBR_max_bitrate]&&(N[G][K]*=$[q.VBR_max_bitrate],N[G][K]/=v),R[G][K]>N[G][K]&&(R[G][K]=N[G][K]);return V},this.bitpressure_strategy=function(g,h,b,w){for(var d=0;d<g.mode_gr;d++)for(var $=0;$<g.channels_out;$++){for(var R=g.l3_side.tt[d][$],N=h[d][$],U=0,q=0;q<R.psy_lmax;q++)N[U++]*=1+.029*q*q/ht.SBMAX_l/ht.SBMAX_l;if(R.block_type==ht.SHORT_TYPE)for(var q=R.sfb_smin;q<ht.SBMAX_s;q++)N[U++]*=1+.029*q*q/ht.SBMAX_s/ht.SBMAX_s,N[U++]*=1+.029*q*q/ht.SBMAX_s/ht.SBMAX_s,N[U++]*=1+.029*q*q/ht.SBMAX_s/ht.SBMAX_s;w[d][$]=0|Math.max(b[d][$],.9*w[d][$])}},this.VBR_new_prepare=function(g,h,b,w,d,$){var R=g.internal_flags,N=1,U=0,q=0,W;if(g.free_format){R.bitrate_index=0;var se=new MeanBits(U);W=t.ResvFrameBegin(g,se),U=se.bits,d[0]=W}else{R.bitrate_index=R.VBR_max_bitrate;var se=new MeanBits(U);t.ResvFrameBegin(g,se),U=se.bits,get_framebits(g,d),W=d[R.VBR_max_bitrate]}for(var V=0;V<R.mode_gr;V++){r.on_pe(g,h,$[V],U,V,0),R.mode_ext==ht.MPG_MD_MS_LR&&ms_convert(R.l3_side,V);for(var v=0;v<R.channels_out;++v){var L=R.l3_side.tt[V][v];R.masking_lower=Math.pow(10,R.PSY.mask_adjust*.1),init_outer_loop(R,L),r.calc_xmin(g,b[V][v],L,w[V][v])!=0&&(N=0),q+=$[V][v]}}for(var V=0;V<R.mode_gr;V++)for(var v=0;v<R.channels_out;v++)q>W&&($[V][v]*=W,$[V][v]/=q);return N},this.calc_target_bits=function(g,h,b,w,d,$){var R=g.internal_flags,N=R.l3_side,U,q,W,se,V=0;R.bitrate_index=R.VBR_max_bitrate;var v=new MeanBits(V);for($[0]=t.ResvFrameBegin(g,v),V=v.bits,R.bitrate_index=1,V=e.getframebits(g)-R.sideinfo_len*8,d[0]=V/(R.mode_gr*R.channels_out),V=g.VBR_mean_bitrate_kbps*g.framesize*1e3,R.substep_shaping&1&&(V*=1.09),V/=g.out_samplerate,V-=R.sideinfo_len*8,V/=R.mode_gr*R.channels_out,U=.93+.07*(11-g.compression_ratio)/(11-5.5),U<.9&&(U=.9),U>1&&(U=1),q=0;q<R.mode_gr;q++){var L=0;for(W=0;W<R.channels_out;W++){if(w[q][W]=int(U*V),h[q][W]>700){var G=int((h[q][W]-700)/1.4),X=N.tt[q][W];w[q][W]=int(U*V),X.block_type==ht.SHORT_TYPE&&G<V/2&&(G=V/2),G>V*3/2?G=V*3/2:G<0&&(G=0),w[q][W]+=G}w[q][W]>LameInternalFlags.MAX_BITS_PER_CHANNEL&&(w[q][W]=LameInternalFlags.MAX_BITS_PER_CHANNEL),L+=w[q][W]}if(L>LameInternalFlags.MAX_BITS_PER_GRANULE)for(W=0;W<R.channels_out;++W)w[q][W]*=LameInternalFlags.MAX_BITS_PER_GRANULE,w[q][W]/=L}if(R.mode_ext==ht.MPG_MD_MS_LR)for(q=0;q<R.mode_gr;q++)r.reduce_side(w[q],b[q],V*R.channels_out,LameInternalFlags.MAX_BITS_PER_GRANULE);for(se=0,q=0;q<R.mode_gr;q++)for(W=0;W<R.channels_out;W++)w[q][W]>LameInternalFlags.MAX_BITS_PER_CHANNEL&&(w[q][W]=LameInternalFlags.MAX_BITS_PER_CHANNEL),se+=w[q][W];if(se>$[0])for(q=0;q<R.mode_gr;q++)for(W=0;W<R.channels_out;W++)w[q][W]*=$[0],w[q][W]/=se}}var Ym=Km,Zm=Et,K0=Zm.assert;function Qm(){var e;this.setModules=function(t){e=t},this.ResvFrameBegin=function(t,r){var a=t.internal_flags,n,i=a.l3_side,s=e.getframebits(t);r.bits=(s-a.sideinfo_len*8)/a.mode_gr;var o=8*256*a.mode_gr-8;t.brate>320?n=8*int(t.brate*1e3/(t.out_samplerate/1152)/8+.5):(n=8*1440,t.strict_ISO&&(n=8*int(32e4/(t.out_samplerate/1152)/8+.5))),a.ResvMax=n-s,a.ResvMax>o&&(a.ResvMax=o),(a.ResvMax<0||t.disable_reservoir)&&(a.ResvMax=0);var l=r.bits*a.mode_gr+Math.min(a.ResvSize,a.ResvMax);return l>n&&(l=n),K0(a.ResvMax%8==0),K0(a.ResvMax>=0),i.resvDrain_pre=0,a.pinfo!=null&&(a.pinfo.mean_bits=r.bits/2,a.pinfo.resvsize=a.ResvSize),l},this.ResvMaxBits=function(t,r,a,n){var i=t.internal_flags,s,o=i.ResvSize,l=i.ResvMax;n!=0&&(o+=r),i.substep_shaping&1&&(l*=.9),a.bits=r,o*10>l*9?(s=o-l*9/10,a.bits+=s,i.substep_shaping|=128):(s=0,i.substep_shaping&=127,!t.disable_reservoir&&!(i.substep_shaping&1)&&(a.bits-=.1*r));var c=o<i.ResvMax*6/10?o:i.ResvMax*6/10;return c-=s,c<0&&(c=0),c},this.ResvAdjust=function(t,r){t.ResvSize-=r.part2_3_length+r.part2_length},this.ResvFrameEnd=function(t,r){var a,n=t.l3_side;t.ResvSize+=r*t.mode_gr;var i=0;n.resvDrain_post=0,n.resvDrain_pre=0,(a=t.ResvSize%8)!=0&&(i+=a),a=t.ResvSize-i-t.ResvMax,a>0&&(i+=a);{var s=Math.min(n.main_data_begin*8,i)/8;n.resvDrain_pre+=8*s,i-=8*s,t.ResvSize-=8*s,n.main_data_begin-=s}n.resvDrain_post+=i,t.ResvSize-=i}}var Jm=Qm;function eg(){var e="http://www.mp3dev.org/",t=3,r=98,a=4,n=0,i=93;this.getLameVersion=function(){return t+"."+r+"."+a},this.getLameShortVersion=function(){return t+"."+r+"."+a},this.getLameVeryShortVersion=function(){return"LAME"+t+"."+r+"r"},this.getPsyVersion=function(){return n+"."+i},this.getLameUrl=function(){return e},this.getLameOsBitness=function(){return"32bits"}}var tg=eg,Ra=Et,rg=Ra.System,vo=Ra.VbrMode,Y0=Ra.ShortBlock,ag=Ra.Arrays,Qn=Ra.new_byte,ng=Ra.assert;sn.NUMTOCENTRIES=100;sn.MAXFRAMESIZE=2880;function sn(){var e,t,r;this.setModules=function(V,v,L){e=V,t=v,r=L};var a=1,n=2,i=4,s=8,o=sn.NUMTOCENTRIES,l=sn.MAXFRAMESIZE,c=o+4+4+4+4+4,f=c+9+1+1+8+1+1+3+1+1+2+4+2+2,p=128,_=64,S=32,y=null,I="Xing",M="Info",g=[0,49345,49537,320,49921,960,640,49729,50689,1728,1920,51009,1280,50625,50305,1088,52225,3264,3456,52545,3840,53185,52865,3648,2560,51905,52097,2880,51457,2496,2176,51265,55297,6336,6528,55617,6912,56257,55937,6720,7680,57025,57217,8e3,56577,7616,7296,56385,5120,54465,54657,5440,55041,6080,5760,54849,53761,4800,4992,54081,4352,53697,53377,4160,61441,12480,12672,61761,13056,62401,62081,12864,13824,63169,63361,14144,62721,13760,13440,62529,15360,64705,64897,15680,65281,16320,16e3,65089,64001,15040,15232,64321,14592,63937,63617,14400,10240,59585,59777,10560,60161,11200,10880,59969,60929,11968,12160,61249,11520,60865,60545,11328,58369,9408,9600,58689,9984,59329,59009,9792,8704,58049,58241,9024,57601,8640,8320,57409,40961,24768,24960,41281,25344,41921,41601,25152,26112,42689,42881,26432,42241,26048,25728,42049,27648,44225,44417,27968,44801,28608,28288,44609,43521,27328,27520,43841,26880,43457,43137,26688,30720,47297,47489,31040,47873,31680,31360,47681,48641,32448,32640,48961,32e3,48577,48257,31808,46081,29888,30080,46401,30464,47041,46721,30272,29184,45761,45953,29504,45313,29120,28800,45121,20480,37057,37249,20800,37633,21440,21120,37441,38401,22208,22400,38721,21760,38337,38017,21568,39937,23744,23936,40257,24320,40897,40577,24128,23040,39617,39809,23360,39169,22976,22656,38977,34817,18624,18816,35137,19200,35777,35457,19008,19968,36545,36737,20288,36097,19904,19584,35905,17408,33985,34177,17728,34561,18368,18048,34369,33281,17088,17280,33601,16640,33217,32897,16448];function h(V,v){if(V.nVbrNumFrames++,V.sum+=v,V.seen++,!(V.seen<V.want)&&(V.pos<V.size&&(V.bag[V.pos]=V.sum,V.pos++,V.seen=0),V.pos==V.size)){for(var L=1;L<V.size;L+=2)V.bag[L/2]=V.bag[L];V.want*=2,V.pos/=2}}function b(V,v){if(!(V.pos<=0))for(var L=1;L<o;++L){var G=L/o,X,K,J=0|Math.floor(G*V.pos);J>V.pos-1&&(J=V.pos-1),X=V.bag[J],K=V.sum;var F=0|256*X/K;F>255&&(F=255),v[L]=255&F}}this.addVbrFrame=function(V){var v=V.internal_flags,L=Tables.bitrate_table[V.version][v.bitrate_index];ng(v.VBR_seek_table.bag!=null),h(v.VBR_seek_table,L)};function w(V,v){var L=V[v+0]&255;return L<<=8,L|=V[v+1]&255,L<<=8,L|=V[v+2]&255,L<<=8,L|=V[v+3]&255,L}function d(V,v,L){V[v+0]=255&(L>>24&255),V[v+1]=255&(L>>16&255),V[v+2]=255&(L>>8&255),V[v+3]=255&(L&255)}function $(V,v,L){V[v+0]=255&(L>>8&255),V[v+1]=255&(L&255)}function R(V,v){return new String(V,v,I.length(),y).equals(I)||new String(V,v,M.length(),y).equals(M)}function N(V,v,L){return 255&(V<<v|L&~(-1<<v))}function U(V,v){var L=V.internal_flags;v[0]=N(v[0],8,255),v[1]=N(v[1],3,7),v[1]=N(v[1],1,V.out_samplerate<16e3?0:1),v[1]=N(v[1],1,V.version),v[1]=N(v[1],2,1),v[1]=N(v[1],1,V.error_protection?0:1),v[2]=N(v[2],4,L.bitrate_index),v[2]=N(v[2],2,L.samplerate_index),v[2]=N(v[2],1,0),v[2]=N(v[2],1,V.extension),v[3]=N(v[3],2,V.mode.ordinal()),v[3]=N(v[3],2,L.mode_ext),v[3]=N(v[3],1,V.copyright),v[3]=N(v[3],1,V.original),v[3]=N(v[3],2,V.emphasis),v[0]=255;var G=255&(v[1]&241),X;V.version==1?X=p:V.out_samplerate<16e3?X=S:X=_,V.VBR==vo.vbr_off&&(X=V.brate);var K;V.free_format?K=0:K=255&16*e.BitrateIndex(X,V.version,V.out_samplerate),V.version==1?(v[1]=255&(G|10),G=255&(v[2]&13),v[2]=255&(K|G)):(v[1]=255&(G|2),G=255&(v[2]&13),v[2]=255&(K|G))}this.getVbrTag=function(V){var v=new VBRTagData,L=0;v.flags=0;var G=V[L+1]>>3&1,X=V[L+2]>>2&3,K=V[L+3]>>6&3,J=V[L+2]>>4&15;if(J=Tables.bitrate_table[G][J],V[L+1]>>4==14?v.samprate=Tables.samplerate_table[2][X]:v.samprate=Tables.samplerate_table[G][X],G!=0?K!=3?L+=36:L+=21:K!=3?L+=21:L+=13,!R(V,L))return null;L+=4,v.hId=G;var F=v.flags=w(V,L);if(L+=4,F&a&&(v.frames=w(V,L),L+=4),F&n&&(v.bytes=w(V,L),L+=4),F&i){if(v.toc!=null)for(var E=0;E<o;E++)v.toc[E]=V[L+E];L+=o}v.vbrScale=-1,F&s&&(v.vbrScale=w(V,L),L+=4),v.headersize=(G+1)*72e3*J/v.samprate,L+=21;var x=V[L+0]<<4;x+=V[L+1]>>4;var T=(V[L+1]&15)<<8;return T+=V[L+2]&255,(x<0||x>3e3)&&(x=-1),(T<0||T>3e3)&&(T=-1),v.encDelay=x,v.encPadding=T,v},this.InitVbrTag=function(V){var v=V.internal_flags,L;V.version==1?L=p:V.out_samplerate<16e3?L=S:L=_,V.VBR==vo.vbr_off&&(L=V.brate);var G=(V.version+1)*72e3*L/V.out_samplerate,X=v.sideinfo_len+f;if(v.VBR_seek_table.TotalFrameSize=G,G<X||G>l){V.bWriteVbrTag=!1;return}v.VBR_seek_table.nVbrNumFrames=0,v.VBR_seek_table.nBytesWritten=0,v.VBR_seek_table.sum=0,v.VBR_seek_table.seen=0,v.VBR_seek_table.want=1,v.VBR_seek_table.pos=0,v.VBR_seek_table.bag==null&&(v.VBR_seek_table.bag=new int[400],v.VBR_seek_table.size=400);var K=Qn(l);U(V,K);for(var J=v.VBR_seek_table.TotalFrameSize,F=0;F<J;++F)t.add_dummy_byte(V,K[F]&255,1)};function q(V,v){var L=v^V;return v=v>>8^g[L&255],v}this.updateMusicCRC=function(V,v,L,G){for(var X=0;X<G;++X)V[0]=q(v[L+X],V[0])};function W(V,v,L,G,X){var K=V.internal_flags,J=0,F=V.encoder_delay,E=V.encoder_padding,x=100-10*V.VBR_q-V.quality,T=r.getLameVeryShortVersion(),k,z=0,te,le=[1,5,3,2,4,0,3],Z=0|(V.lowpassfreq/100+.5>255?255:V.lowpassfreq/100+.5),ee=0,_e=0,ye=0,Ie=V.internal_flags.noise_shaping,ze=0,Be=0,Ae=0,qe=0,ut=0,Ft=(V.exp_nspsytune&1)!=0,B=(V.exp_nspsytune&2)!=0,O=!1,Re=!1,Ne=V.internal_flags.nogap_total,Ze=V.internal_flags.nogap_current,je=V.ATHtype,Pe=0,Ce;switch(V.VBR){case vbr_abr:Ce=V.VBR_mean_bitrate_kbps;break;case vbr_off:Ce=V.brate;break;default:Ce=V.VBR_min_bitrate_kbps}switch(V.VBR.ordinal()<le.length?k=le[V.VBR.ordinal()]:k=0,te=16*z+k,K.findReplayGain&&(K.RadioGain>510&&(K.RadioGain=510),K.RadioGain<-510&&(K.RadioGain=-510),_e=8192,_e|=3072,K.RadioGain>=0?_e|=K.RadioGain:(_e|=512,_e|=-K.RadioGain)),K.findPeakSample&&(ee=Math.abs(0|K.PeakSample/32767*Math.pow(2,23)+.5)),Ne!=-1&&(Ze>0&&(Re=!0),Ze<Ne-1&&(O=!0)),Pe=je+((Ft?1:0)<<4)+((B?1:0)<<5)+((O?1:0)<<6)+((Re?1:0)<<7),x<0&&(x=0),V.mode){case MONO:ze=0;break;case STEREO:ze=1;break;case DUAL_CHANNEL:ze=2;break;case JOINT_STEREO:V.force_ms?ze=4:ze=3;break;case NOT_SET:default:ze=7;break}V.in_samplerate<=32e3?Ae=0:V.in_samplerate==48e3?Ae=2:V.in_samplerate>48e3?Ae=3:Ae=1,(V.short_blocks==Y0.short_block_forced||V.short_blocks==Y0.short_block_dispensed||V.lowpassfreq==-1&&V.highpassfreq==-1||V.scale_left<V.scale_right||V.scale_left>V.scale_right||V.disable_reservoir&&V.brate<320||V.noATH||V.ATHonly||je==0||V.in_samplerate<=32e3)&&(Be=1),qe=Ie+(ze<<2)+(Be<<5)+(Ae<<6),ut=K.nMusicCRC,d(L,G+J,x),J+=4;for(var Ve=0;Ve<9;Ve++)L[G+J+Ve]=255&T.charAt(Ve);J+=9,L[G+J]=255&te,J++,L[G+J]=255&Z,J++,d(L,G+J,ee),J+=4,$(L,G+J,_e),J+=2,$(L,G+J,ye),J+=2,L[G+J]=255&Pe,J++,Ce>=255?L[G+J]=255:L[G+J]=255&Ce,J++,L[G+J]=255&F>>4,L[G+J+1]=255&(F<<4)+(E>>8),L[G+J+2]=255&E,J+=3,L[G+J]=255&qe,J++,L[G+J++]=0,$(L,G+J,V.preset),J+=2,d(L,G+J,v),J+=4,$(L,G+J,ut),J+=2;for(var Le=0;Le<J;Le++)X=q(L[G+Le],X);return $(L,G+J,X),J+=2,J}function se(V){V.seek(0);var v=Qn(10);V.readFully(v);var L;return new String(v,"ISO-8859-1").startsWith("ID3")?L=0:L=((v[6]&127)<<21|(v[7]&127)<<14|(v[8]&127)<<7|v[9]&127)+v.length,L}this.getLameTagFrame=function(V,v){var L=V.internal_flags;if(!V.bWriteVbrTag||L.Class_ID!=Lame.LAME_ID||L.VBR_seek_table.pos<=0)return 0;if(v.length<L.VBR_seek_table.TotalFrameSize)return L.VBR_seek_table.TotalFrameSize;ag.fill(v,0,L.VBR_seek_table.TotalFrameSize,0),U(V,v);var G=Qn(o);if(V.free_format)for(var X=1;X<o;++X)G[X]=255&255*X/100;else b(L.VBR_seek_table,G);var K=L.sideinfo_len;V.error_protection&&(K-=2),V.VBR==vo.vbr_off?(v[K++]=255&M.charAt(0),v[K++]=255&M.charAt(1),v[K++]=255&M.charAt(2),v[K++]=255&M.charAt(3)):(v[K++]=255&I.charAt(0),v[K++]=255&I.charAt(1),v[K++]=255&I.charAt(2),v[K++]=255&I.charAt(3)),d(v,K,a+n+i+s),K+=4,d(v,K,L.VBR_seek_table.nVbrNumFrames),K+=4;var J=L.VBR_seek_table.nBytesWritten+L.VBR_seek_table.TotalFrameSize;d(v,K,0|J),K+=4,rg.arraycopy(G,0,v,K,G.length),K+=G.length,V.error_protection&&t.CRC_writeheader(L,v);for(var F=0,X=0;X<K;X++)F=q(v[X],F);return K+=W(V,J,v,K,F),L.VBR_seek_table.TotalFrameSize},this.putVbrTag=function(V,v){var L=V.internal_flags;if(L.VBR_seek_table.pos<=0||(v.seek(v.length()),v.length()==0))return-1;var G=se(v);v.seek(G);var X=Qn(l),K=getLameTagFrame(V,X);return K>X.length?-1:(K<1||v.write(X,0,K),0)}}var ig=sn,vh=Et,Z0=vh.new_byte,sg=vh.assert,og=Eo(),ug=Vm,lg=_h,dg=bh(),pg=Ym,fg=yh(),cg=Jm,hg=un,_g=To();Gt();var mg=tg,gg=ig;function bg(){this.setModules=function(e,t){}}function yg(){this.setModules=function(e,t,r){}}function wg(){}function vg(){this.setModules=function(e,t){}}function $g(e,t,r){arguments.length!=3&&(console.error("WARN: Mp3Encoder(channels, samplerate, kbps) not specified"),e=1,t=44100,r=128);var a=new og,n=new bg,i=new lg,s=new _g,o=new ug,l=new dg,c=new pg,f=new gg,p=new mg,_=new vg,S=new cg,y=new fg,I=new yg,M=new wg;a.setModules(i,s,o,l,c,f,p,_,M),s.setModules(i,M,p,f),_.setModules(s,p),o.setModules(a),c.setModules(s,S,l,y),l.setModules(y,S,a.enc.psy),S.setModules(s),y.setModules(l),f.setModules(a,s,p),n.setModules(I,M),I.setModules(p,_,o);var g=a.lame_init();g.num_channels=e,g.in_samplerate=t,g.brate=r,g.mode=hg.STEREO,g.quality=3,g.bWriteVbrTag=!1,g.disable_reservoir=!0,g.write_id3tag_automatic=!1,a.lame_init_params(g);var h=1152,b=0|1.25*h+7200,w=Z0(b);this.encodeBuffer=function(d,$){e==1&&($=d),sg(d.length==$.length),d.length>h&&(h=d.length,b=0|1.25*h+7200,w=Z0(b));var R=a.lame_encode_buffer(g,d,$,d.length,w,0,b);return new Int8Array(w.subarray(0,R))},this.flush=function(){var d=a.lame_encode_flush(g,w,0,b);return new Int8Array(w.subarray(0,d))}}function yr(){this.dataOffset=0,this.dataLen=0,this.channels=0,this.sampleRate=0}function ri(e){return e.charCodeAt(0)<<24|e.charCodeAt(1)<<16|e.charCodeAt(2)<<8|e.charCodeAt(3)}yr.RIFF=ri("RIFF");yr.WAVE=ri("WAVE");yr.fmt_=ri("fmt ");yr.data=ri("data");yr.readHeader=function(e){var t=new yr,r=e.getUint32(0,!1);if(yr.RIFF==r&&(e.getUint32(4,!0),yr.WAVE==e.getUint32(8,!1)&&yr.fmt_==e.getUint32(12,!1))){var a=e.getUint32(16,!0),n=20;switch(a){case 16:case 18:t.channels=e.getUint16(n+2,!0),t.sampleRate=e.getUint32(n+4,!0);break;default:throw"extended fmt chunk not implemented"}n+=a;for(var i=yr.data,s=0;i!=r&&(r=e.getUint32(n,!1),s=e.getUint32(n+4,!0),i!=r);)n+=s+8;return t.dataLen=s,t.dataOffset=n+8,t}};var $h=Q0.Mp3Encoder=$g,Qg=Q0.WavHeader=yr;var{SAMPLE_RATE:ii,TRAINING_SAMPLES:xg}=k0,r3=window.MODEL_URL||"./model/htdemucs_fp16weights.onnx",Tr=e=>document.getElementById(e),Ur=e=>{Tr("status").textContent=e,console.log("STATUS",e,"")},ai=e=>{Tr("bar").style.width=Math.round(e*100)+"%",Tr("pct").textContent=Math.round(e*100)+"%"};yt.wasm.wasmPaths="./";yt.wasm.numThreads=self.crossOriginIsolated?Math.min(4,navigator.hardwareConcurrency||2):1;var ln=null,ni="",xh=7;async function Sg(){let e="stem-demucs-v1",t="./dm-model-v1";try{let o=await(await caches.open(e)).match(t);if(o)return Ur("\u062C\u0627\u0631\u064A \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0646\u0645\u0648\u0630\u062C \u0645\u0646 \u0627\u0644\u0630\u0627\u0643\u0631\u0629..."),await o.arrayBuffer()}catch{}let r=[],a=0;for(let s=0;s<xh;s++){let o=await fetch("./dm.part"+s);if(!o.ok)throw new Error("model download failed: part "+s+" "+o.status);let l=new Uint8Array(await o.arrayBuffer());r.push(l),a+=l.length,ai((s+1)/xh),Ur(`\u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0646\u0645\u0648\u0630\u062C (\u0645\u0631\u0629 \u0648\u0627\u062D\u062F\u0629 \u0641\u0642\u0637): ${(a/1048576).toFixed(0)} MB`)}let n=new Uint8Array(a),i=0;for(let s of r)n.set(s,i),i+=s.length;try{await(await caches.open(e)).put(t,new Response(new Blob([n])))}catch{}return n.buffer}async function kg(){if(ln)return ln;let e=await Sg();Ur("\u062A\u062C\u0647\u064A\u0632 \u0627\u0644\u0646\u0645\u0648\u0630\u062C...");let t=new URLSearchParams(location.search).get("backend")||"",r=t?[t]:navigator.gpu?["webgpu","wasm"]:["wasm"],a;for(let n of r)try{return ln=await Fn.create(e,{executionProviders:[n],graphOptimizationLevel:new URLSearchParams(location.search).get("opt")||"disabled",enableCpuMemArena:!1,enableMemPattern:!1}),ni=n,e=null,ln}catch(i){a=i,console.warn("backend failed",n,i)}throw a}async function Tg(e){let t=await e.arrayBuffer(),r=window.AudioContext||window.webkitAudioContext,a=new r,n=await new Promise((p,_)=>a.decodeAudioData(t,p,_));a.close&&a.close();let i=Math.ceil(n.duration*ii),s=new OfflineAudioContext(2,i,ii),o=s.createBufferSource();o.buffer=n,o.connect(s.destination),o.start();let l=await s.startRendering(),c=l.getChannelData(0).slice(),f=(l.numberOfChannels>1?l.getChannelData(1):l.getChannelData(0)).slice();return{l:c,r:f}}async function Eg(e,t,r){let a=xg,n=e.length,i=Math.floor(a/4),s=a-i,o=Math.max(1,Math.ceil(n/s)),l={vL:new Float32Array(n),vR:new Float32Array(n),mL:new Float32Array(n),mR:new Float32Array(n)},c=new Float32Array(n),f=new Float32Array(a).fill(1);for(let _=0;_<i;_++)f[_]=_/i,f[a-1-_]=_/i;let p=new Float32Array(2*a);for(let _=0;_<o;_++){let S=_*s,y=Math.min(S+a,n),I=y-S;p.fill(0),p.set(e.subarray(S,y),0),p.set(t.subarray(S,y),a);let M=await ln.run({mix:new sr("float32",p,[1,2,a])}),g=M.stems.data,h=(b,w,d)=>g[(b*2+w)*a+d];for(let b=0;b<I;b++){let w=f[b]||.001,d=S+b;l.vL[d]+=h(3,0,b)*w,l.vR[d]+=h(3,1,b)*w,l.mL[d]+=(h(0,0,b)+h(1,0,b)+h(2,0,b))*w,l.mR[d]+=(h(0,1,b)+h(1,1,b)+h(2,1,b))*w,c[d]+=w}M.stems.dispose&&M.stems.dispose(),r((_+1)/o),await new Promise(b=>setTimeout(b,0))}for(let _=0;_<n;_++){let S=Math.max(c[_],1e-8);l.vL[_]/=S,l.vR[_]/=S,l.mL[_]/=S,l.mR[_]/=S}return l}function Sh(e,t,r=192){let a=new $h(2,ii,r),n=l=>{let c=new Int16Array(l.length);for(let f=0;f<l.length;f++){let p=Math.max(-1,Math.min(1,l[f]));c[f]=p<0?p*32768:p*32767}return c},i=[],s=1152*20;for(let l=0;l<e.length;l+=s){let c=a.encodeBuffer(n(e.subarray(l,l+s)),n(t.subarray(l,l+s)));c.length&&i.push(new Uint8Array(c))}let o=a.flush();return o.length&&i.push(new Uint8Array(o)),new Blob(i,{type:"audio/mpeg"})}function kh(e,t,r){let a=URL.createObjectURL(t),n=document.createElement("div");n.className="res";let i=document.createElement("div");i.textContent=e,i.className="rl";let s=document.createElement("audio");s.controls=!0,s.src=a;let o=document.createElement("a");if(o.href=a,o.download=r,o.textContent="\u062A\u062D\u0645\u064A\u0644 / \u062D\u0641\u0638",o.className="btn",n.append(i,s,o),navigator.canShare&&navigator.canShare({files:[new File([t],r,{type:"audio/mpeg"})]})){let l=document.createElement("button");l.textContent="\u0645\u0634\u0627\u0631\u0643\u0629 / \u062D\u0641\u0638 \u0641\u064A \u0627\u0644\u0645\u0644\u0641\u0627\u062A",l.className="btn",l.onclick=()=>navigator.share({files:[new File([t],r,{type:"audio/mpeg"})]}).catch(()=>{}),n.append(l)}Tr("results").append(n)}async function Th(e){Tr("results").innerHTML="",Tr("pick").disabled=!0;let t=performance.now();try{await kg(),Ur("\u0642\u0631\u0627\u0621\u0629 \u0627\u0644\u0623\u063A\u0646\u064A\u0629..."),ai(0);let{l:r,r:a}=await Tg(e);Ur(`\u0641\u0635\u0644 \u0627\u0644\u0635\u0648\u062A (${ni})...`);let n=await Eg(r,a,o=>{ai(o)});Ur("\u062A\u062C\u0647\u064A\u0632 \u0627\u0644\u0645\u0644\u0641\u0627\u062A...");let i=e.name.replace(/\.[^.]+$/,"");kh("\u0635\u0648\u062A \u0627\u0644\u0645\u063A\u0646\u064A \u0641\u0642\u0637",Sh(n.vL,n.vR),`${i} - vocals.mp3`),kh("\u0627\u0644\u0645\u0648\u0633\u064A\u0642\u0649 \u0641\u0642\u0637",Sh(n.mL,n.mR),`${i} - music.mp3`);let s=((performance.now()-t)/1e3).toFixed(0);Ur(`\u062A\u0645 (${s} \u062B\u0627\u0646\u064A\u0629\u060C ${ni})`),ai(1),window.__done={secs:s,backend:ni,dur:r.length/ii}}catch(r){console.error(r),Ur("\u062D\u0635\u0644 \u062E\u0637\u0623: "+(r&&r.message?r.message:r)),window.__error=String(r&&r.stack||r)}finally{Tr("pick").disabled=!1}}Tr("file").addEventListener("change",e=>{let t=e.target.files[0];t&&Th(t)});Tr("pick").addEventListener("click",()=>Tr("file").click());window.__run=Th;
/*! Bundled license information:

onnxruntime-web/dist/ort.bundle.min.mjs:
  (*!
   * ONNX Runtime Web v1.22.0
   * Copyright (c) Microsoft Corporation. All rights reserved.
   * Licensed under the MIT License.
   *)

onnxruntime-web/dist/ort.bundle.min.mjs:
  (**
   * @license
   * Copyright 2021 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)
  (**
   * @license
   * Copyright 2020 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)
  (**
   * @license
   * Copyright 2019 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)
*/
