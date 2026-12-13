import { UsersRepository } from "../repositories/sessions.repository.js";
//import { createHash, isValidPassword } from "../utils/hash.js";
import { generateToken } from "../utils/jwt.js";

const createServiceError = (message, statusCode) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

export class SessionsService {
  static create = async (userData) => {
    return await UsersRepository.create(userData);
  };

  static findByEmail = async (email) => {
    return await UsersRepository.findByEmail(email);
  };
  static findById = async (id) => {
    return await UsersRepository.findById(id);
  };
  static loginStateLess = async (credentials = {}) => {
    const user = await SessionsService.authenticate(credentials);

    return generateToken(user);
  };

  static getAllUsers = async () => {
    return await UsersRepository.find();
  } 
}
