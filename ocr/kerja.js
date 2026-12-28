/* Beri data bahasa daripada msa.json kepada pembaca gambar */
{
const asal=self.fetch.bind(self),D=new URL('./',self.OCR_ASAS).href;
self.fetch=async(u,o)=>{if(!/traineddata/.test(String(u)))return asal(u,o);const j=await(await asal(D+'msa.json')).json(),b=atob(j.msa),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return new Response(a)};
importScripts(D+'worker.min.js');
}
