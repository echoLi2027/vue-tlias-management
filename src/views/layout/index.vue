<script setup>
// import router from '../../router';
import {ref, onMounted} from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import { useRouter } from 'vue-router';

let router = useRouter();
const loginName = ref('')

onMounted( () => {
  let loginUser = JSON.parse(localStorage.getItem('loginUser'))
  if (loginUser) {
    loginName.value = loginUser.name
  }
})

const logout = () => {
  ElMessageBox.confirm("are you sure to logout?", 'prompt', {
    confirmButtonText: 'yes',
    cancelButtonText: 'No',
    type:'warning'
  }).then( () => {
    ElMessage.success('logout success')
    localStorage.removeItem('loginUser')
    router.push('/login')
  })
}

</script>

<template>
  <div class="common-layout">
    <el-container>
      <!-- Header area -->
      <el-header class="header">
        <span class="title">Tlias student management platform</span>
        <span class="right_tool">
          <a href="">
            <el-icon><EditPen /></el-icon> change password &nbsp;&nbsp;&nbsp; |  &nbsp;&nbsp;&nbsp;
          </a>
          <a href="javascript:void(0)" @click="logout">
            <el-icon><SwitchButton /></el-icon> logout [{{ loginName }}]
          </a>
        </span>
      </el-header>
      
      <el-container>
        <!-- left side bar -->
        <el-aside width="200px" class="aside">
          <el-menu router>
              <!-- index menu -->
              <el-menu-item index="/index">
                <el-icon><Promotion /></el-icon> index
              </el-menu-item>
              
              <!-- class management -->
              <el-sub-menu index="/manage">
                <template #title>
                  <el-icon><Menu /></el-icon> class and student
                </template>
                <el-menu-item index="/clazz">
                  <el-icon><HomeFilled /></el-icon>calss management
                </el-menu-item>
                <el-menu-item index="/stu">
                  <el-icon><UserFilled /></el-icon>student management
                </el-menu-item>
              </el-sub-menu>
              
              <!-- system info management -->
              <el-sub-menu index="/system">
                <template #title>
                  <el-icon><Tools /></el-icon>system information
                </template>
                <el-menu-item index="/dept">
                  <el-icon><HelpFilled /></el-icon>department management
                </el-menu-item>
                <el-menu-item index="/emp">
                  <el-icon><Avatar /></el-icon>employee management
                </el-menu-item>
              </el-sub-menu>
              
              <!-- statistic accounting -->
              <el-sub-menu index="/report">
                <template #title>
                  <el-icon><Histogram /></el-icon>data statistics
                </template>
                <el-menu-item index="/empReport">
                  <el-icon><InfoFilled /></el-icon>employee statistics
                </el-menu-item>
                <el-menu-item index="/stuReport">
                  <el-icon><Share /></el-icon>student statistics
                </el-menu-item>
                <el-menu-item index="/log">
                  <el-icon><Document /></el-icon>log statistics
                </el-menu-item>
              </el-sub-menu>
          </el-menu>
        </el-aside>
        
        <el-main>
          <router-view></router-view>
        </el-main>
      </el-container>
      
    </el-container>
  </div>
</template>

<style scoped>
.header {
  background-image: linear-gradient(to right, #00547d, #007fa4, #00aaa0, #00d072, #a8eb12);
}

.title {
  color: white;
  font-size: 40px;
  font-family: 楷体;
  line-height: 60px;
  font-weight: bolder;
}

.right_tool{
  float: right;
  line-height: 60px;
}

a {
  color: white;
  text-decoration: none;
}

.aside {
  width: 220px;
  border-right: 1px solid #ccc;
  height: 730px;
}
</style>
