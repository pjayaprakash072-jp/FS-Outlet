const MANAGER_TOKEN ="manager_token"

const MANAGER_KEY="manager_user"

export const getManagerToken = ()=> sessionStorage.getItem(MANAGER_TOKEN) 

export const setManagerToken = (token) => sessionStorage.setItem(MANAGER_TOKEN,token) 

export const removeManagerToken = ()=> sessionStorage.removeItem(MANAGER_TOKEN);


export const getManager = ()=>{ 

    try {
        
        return JSON.parse(sessionStorage.getItem(MANAGER_KEY) || "null")
    } catch {
        console.log("No data is getting from the local storage.");
        return null;
    }
}

export const setManager = (manager)=>{
    sessionStorage.setItem(MANAGER_KEY,JSON.stringify(manager)) 
}

export const removeManager = ()=> sessionStorage.removeItem(MANAGER_KEY) 

export const  clearManagerAuth = ()=>{
    removeManagerToken();
    removeManager();
}