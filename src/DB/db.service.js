

export const findOne = async ({

    model ,
    filter={} ,
    select="",
    sort="_id" , 
    populate=[],

} = {}) => {

    return await model
    .findOne(filter)
    .select(select)
    .sort(sort).
    populate(populate)
};


export const findOneAndUpdate = async ({

    model ,
    filter={} ,
    options={new :true},
    select="",
 
    populate=[],

} = {}) => {

    return await model
    .findOneAndUpdate(filter,data,options)
    .select(select).
    populate(populate)
};


export const create = async({model , data ,options } ={} )=> {
    return await model.create(data , options)
}


export const updateOne = async({
    model ,
    filter={},
    data ,
    options={runValidators:true},
    }={})=>{

    return await model.updateOne(filter,data,options)
}

export const deleteOne = async({model , filter ={} , options ={}})=>{

    return await model.deleteOne(filter,options)
}
