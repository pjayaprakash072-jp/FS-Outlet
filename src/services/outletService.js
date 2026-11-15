import api,{ unwrap } from './../utils/api';


const outletService = {
    getOne:async(id)=>unwrap(await api.get(`/outlet/get/${id}`))
}
export default outletService