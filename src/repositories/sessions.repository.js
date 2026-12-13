import { UsersDAO } from "../dao/users.dao.js";
export class UsersRepository{
    static findByEmail = async(email)=>{
        return await UsersDAO.findByEmail(email)
    }

    static create = async (userData) =>{
        return await UsersDAO.create(userData)
    }

    static findById = async (id) => {
        return await UsersDAO.findById(id);
    };

    static find = async () => {
        return await UsersDAO.find();
    }
}