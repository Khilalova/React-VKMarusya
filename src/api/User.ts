import { User, UserSchema } from '.';
import { validateResponse } from './validateResponse';

const URL = 'https://cinemaguide.skillbox.cc/';



export const registerUser = (
  email: string,
  password: string,
  name: string,
  surname: string,
): Promise<void> => {
  return fetch(`${URL}user`, {
    method: 'POST',
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ email, password, name, surname }),
  })
  .then(() => undefined)
}

export const login = (
  email: string,
  password: string,
): Promise<void> => {
  console.log('login called');
  return fetch(`${URL}auth/login`, {
    method: 'POST',
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ email, password }),
    credentials: 'include',
  })
  .then(validateResponse)
  .then(() => undefined)
}


export const fetchMe = ():Promise<User> =>{
  return fetch(`${URL}profile`, {
    method: 'GET',
    credentials: 'include'
  })
  .then(validateResponse)
  .then((response) => response.json())
  .then((data) => UserSchema.parse(data))  
}



export const logout = () => {
  return fetch(`${URL}auth/logout`, {
    method: 'GET',
    credentials: 'include'
  })
  .then(validateResponse)
  .then((response) => response.json())
  .then((data) => UserSchema.parse(data))  
  .catch((error) => {
    console.error('Logout error:', error)
  })
}
