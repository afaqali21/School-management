export const loadState = (key, defaultValue)=>{
    try{
        const stored = localStorage.getItem(key);
        if(stored === null){
            return defaultValue;
        }
        return JSON.parse(stored);
    }
    catch(error){
        return defaultValue;
    }
};
export const saveState = (key,value)=>{
    try{
        localStorage.setItem(
            key,
            JSON.stringify(value)
        );
    }
    catch(error){
        console.log(error);
    }
}
