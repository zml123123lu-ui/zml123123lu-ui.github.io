import { readFile } from 'node:fs/promises';
export async function readContent(file, encoding='utf8', read=readFile) {
  for(let attempt=0;;attempt++) {
    try { return await read(file,encoding); }
    catch(error) {
      if(!['EAGAIN','EBUSY','ETIMEDOUT',-11].includes(error.code) && error.errno!==-11) throw error;
      if(attempt===2) throw new Error(`文件暂时无法读取，请在 Finder 下载后重试：${file}`,{cause:error});
      await new Promise(resolve=>setTimeout(resolve,100*(attempt+1)));
    }
  }
}
