import axios from 'axios';
import { ElMessage } from 'element-plus';
import router from '../router'

const request = axios.create({
  baseURL: '/api',
  timeout: 600000 // incase we are debugging and need more time
})

// axios request interceptor, 
// each request will get loginUser in localSotrage, get token, 
// take the token to server
request.interceptors.request.use(
  (config) => {
    let loginUser = JSON.parse(localStorage.getItem('loginUser'))
    console.log(localStorage.getItem('loginUser'))
    if(loginUser){
      config.headers.token = loginUser.token
    }
    return config
  }
)

// aixos response, interceptor
request.interceptors.response.use(
  (response) => {
    // If the response is successful, return the data
    return response.data;
  },
  (error) => {
    // If the response fails, log the error and return a rejected promise
    if (error.response.status === 401) {
      ElMessage.error("login fail, please try again")
      router.push('/login')
    }else{
      ElMessage.success('interface access error')
    }
    return Promise.reject(error)
  }
)

export default request;