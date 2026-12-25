export const accuracy=(a,b)=>b.length?Math.round([...b].filter((c,i)=>c===a[i]).length/b.length*100):0
