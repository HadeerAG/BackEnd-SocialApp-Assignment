import { CreateOptions, Model, PopulateOption, PopulateOptions, ProjectionType, QueryFilter, QueryOptions, UpdateQuery } from "mongoose";

export abstract class DBRepository<T>{
constructor(public readonly model:Model<T>){
    
}

 create = async ({ data, options = {} } : {data:Partial<T>, options?: CreateOptions})=> {
  return await this.model.create([data]);
};

 findOne = async ({  filter, options , projection }: {
    filter:QueryFilter<T>;
    projection?: ProjectionType<T>;
    options?:QueryOptions<T>

 })=> {
  return await this.model.findOne(filter, options);
};

 find = async ({ filter, options = {} }
     :{filter: QueryFilter<T>,
       options?:QueryOptions<T>
     })=> {
  const data = this.model.find(filter);
  if (options?.limit) {
    data.limit(options.limit)
  }
  if (options?.skip) {
    data.skip(options.skip)
  }
  if (options?.sort) {
    data.sort(options.sort)
  }
  if (options?.populate) {
    data.populate(options.populate as PopulateOptions | PopulateOptions[] )
  }

  return data.exec()
};

 findById = async ({ id, options = {} }: {
    id:any,
    options?:QueryOptions<T>
 })=> {
  return await this.model.findById(id, options);
};

 findByIdAndUpdate = async  ({ id,update, options = {} } : {
    id: any,
    update:UpdateQuery<T>
    options?:QueryOptions<T>
 })=> {
  return await this.model.findByIdAndUpdate(id,update ,{new: true, runValidators: true, ...options});
};

 findOneAndUpdate = async ({ filter,update, options = {} } : {
    filter: QueryFilter<T>,
    update: UpdateQuery<T>,
    options?: QueryOptions<T>
 })=> {
  return await this.model.findOneAndUpdate(filter,update ,{new: true, runValidators: true, ...options});
};

deleteMany = async ({filter}:{filter: QueryFilter<T>})=>{
return await this.model.deleteMany(filter)
}

deleteOne = async ({filter}:{filter: QueryFilter<T>})=>{
return await this.model.deleteOne(filter)
}
}