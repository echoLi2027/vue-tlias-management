<script setup>
  import { ref } from 'vue'
  import { loginApi } from '@/api/login';
  import { ElMessage } from 'element-plus';
  import { useRouter } from 'vue-router';

  let loginForm = ref({username:'', password:''})

  let router = useRouter();

  // login
  const login = async () => {
    const result = await loginApi(loginForm.value)
    if(result.code){
      ElMessage.success("login success")
      localStorage.setItem('loginUser', JSON.stringify(result.data))
      router.push('/'); // redirect to index/homepage
    }else{
      ElMessage.error(result.msg);
    }
  }

  // cancel
  const clear = () => {
    loginForm.value = {
      username: '',
      password: ''
    }
  }
  
</script>

<template>
  <div id="container">
    <div class="login-form">
      <el-form label-width="80px">
        <p class="title">Tlias student management platform</p>
        <el-form-item label="username" prop="username">
          <el-input v-model="loginForm.username" placeholder="input username"></el-input>
        </el-form-item>

        <el-form-item label="password" prop="password">
          <el-input type="password" v-model="loginForm.password" placeholder="input password"></el-input>
        </el-form-item>

        <el-form-item>
          <el-button class="button" type="primary" @click="login">login</el-button>
          <el-button class="button" type="info" @click="clear">reset</el-button>
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>

<style scoped>
#container {
  padding: 10%;
  height: 410px;
  background-image: url('../../assets/bg1.jpg');
  background-repeat: no-repeat;
  background-size: cover;
}

.login-form {
  max-width: 400px;
  padding: 30px;
  margin: 0 auto;
  border: 1px solid #e0e0e0;
  border-radius: 10px;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.5);
  background-color: white;
}

.title {
  font-size: 30px;
  font-family: '楷体';
  text-align: center;
  margin-bottom: 30px;
  font-weight: bold;
}

.button {
  margin-top: 30px;
  width: 120px;
}
</style>