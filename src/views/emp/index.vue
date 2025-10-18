<script setup>
import {ref, watch, onMounted} from 'vue';
import { queryEmp, addApi, queryInfoApi, updateApt, deleteApi } from '@/api/emp';
import { ElMessage, ElMessageBox } from 'element-plus';
import { queryAllApi as queryAllDepts } from '@/api/dept';

const searchEmp = ref({
  name: '',
  gender: '',
  date: [],
  begin: '',
  end: ''
})

const empList = ref([])

const dialogVisible = ref(false);
const dialogTitle = ref('');

const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(0)

const employeeFormRef = ref(null);
const employee = ref({
  username : '',
  name: '',
  gender: '',
  phone: '',
  job: '',
  salary: '',
  deptId: '',
  entryDate: '',
  image: '',
  exprList: []
})


const jobs = ref([
  { name: 'head master', value: 1 },
  { name: 'lecturer', value: 2 },
  { name: 'employ manager', value: 3 },
  { name: 'lecture manager', value: 4 },
  { name: 'consultant', value: 5 },
  { name: 'other', value: 6 }
])

const genders = ref([{ name: 'male', value: 1}, { name: 'female', value: 2 }])

const deptList = ref([])

const addEmp = () => {
  dialogVisible.value = true;
  dialogTitle.value = "Add Employee";

  // reset employee object
  employee.value = {
    username : '',
    name: '',
    gender: '',
  phone: '',
  job: '',
  salary: '',
  deptId: '',
  entryDate: '',
  image: '',
  exprList: []
  }
  if(employeeFormRef.value){
    employeeFormRef.value.resetFields();
  }
}

const rules = {
  username: [
    { required: true, message: 'Username is required', trigger: 'blur' },
    { min: 2, max: 20, message: 'Username must be between 2 and 20 characters', trigger: 'blur' }
  ],
  name: [
    { required: true, message: 'Name is required', trigger: 'blur' },
    { min: 2, max: 10, message: 'Name must be between 2 and 10 characters', trigger: 'blur' }
  ],
  gender: [
    { required: true, message: 'please select gender', trigger: 'change' }
  ],
  phone: [
    { required: true, message: 'please input Tel', trigger: 'blur' },
    { pattern: /^1[3,9]\d{9}$/g, message: 'please input valid Tel', trigger: 'blur' }
  ]
}

// :on-success="handleAvatarSuccess"
// :before-upload="beforeAvatarUpload"

// file upload
// after file is uploaded successfully, the response will be passed to this function
const handleAvatarSuccess = (response, uploadFile) => {
  employee.value.image = response.data;
}

// before file is uploaded, this function will be called
const beforeAvatarUpload = (rawFile) => {
  if (rawFile.type !== 'image/jpeg' && rawFile.type !== 'image/png' ){
    Elmessage.error('Only JPG/PNG files are allowed.');
    return false;
  }else if(rawFile.size / 1024 / 1024 > 10) {
    ElMessage.error('Image size cannot exceed 10MB.');
    return false;
  }
  return true;
}




// listen to whole obj
/* const a = ref('');
watch(a, (newVal, oldVal) => {
  // listen to changes in 'a'
  console.log(`a newVal: ${newVal}, oldVal: ${oldVal}`);
})
  */

// {deep: true} listen to changes in any properties, any property changes will trigger the watch
/* const user = ref({name : '', age:10})
    watch(user, (newVal, oldVal)=>{
    console.log(`user newVal: ${newVal}, oldVal: ${oldVal}`);
    }, {deep:true})
*/

// listen to a single property
/*const user = ref({name : '', age:10})
watch(()=> user.value.name, (newVal, oldVal) => {
  console.log(`user name newVal: ${newVal}, oldVal: ${oldVal}`);
})*/

watch( ()=> searchEmp.value.date, (newVal, oldVal)=>{
  if(newVal.length == 2){
    searchEmp.value.begin = newVal[0];
    searchEmp.value.end = newVal[1];
  }else{
    searchEmp.value.begin = '';
    searchEmp.value.end = '';
  }
})



const edit = async (id) => {
  const result = await queryInfoApi(id);
  if(result.code){
    dialogVisible.value = true;
    dialogTitle.value = "Edit Employee";
    employee.value = result.data;

    // set exprList's exprDate property
    let exprList = employee.value.exprList;
    if(exprList && exprList.length > 0){
      exprList.forEach( (item) => {
        item.exprDate = [item.begin, item.end];
      })
    }
  }
}

const deleteById = async (id) => {

  ElMessageBox.confirm('are you sure to delete?','prompt',
    {confirmButtonText: 'yes', cancelButtonText: 'no', type: 'warning'}
  ).then(
    async () => {
      const result = await deleteApi(id);
      if (result.code) {
        ElMessage.success('delete successfully');
        search();
      }else{
        ElMessage.error(result.msg);
      }
    }).catch(() => {
      ElMessage.info('you already canceled operation.');
    })
  
}

const deleteByIds = () => {
  // confirm box
  ElMessageBox.confirm('are you sure to delete?','prompt',
    {confirmButtonText: 'yes', cancelButtonText: 'no', type: 'warning'}
  ).then( async () => {
    console.log("in the deletemethod, selectId is:",selectIds.value);
    if(selectIds.value && selectIds.value.length > 0){
      const result = await deleteApi(selectIds.value);
      if(result.code){
        ElMessage.success('delete successfully');
        search();
      }else{
        ElMessage.error(result.msg);
      }
    }else{
      ElMessage.info("you didn't choose any data to delete");
    }
  }).catch( () => {
    ElMessage.info('you alraedy cancel the operation.')
  })
}

const search = async ()=> {
  // console.log("search: ", searchEmp.value);
  const result = await queryEmp(searchEmp.value.name, searchEmp.value.gender, searchEmp.value.begin, searchEmp.value.end, currentPage.value, pageSize.value);
  console.log("search result: ", result);
  if(result.code){
    empList.value = result.data.rows;
    total.value = result.data.total;
  }
}

// selected emps need to delete
const selectIds = ref([]);
// when selection box changed - selection: current select records(array)
const handleSlectionChange = (selection) => {
  selectIds.value = selection.map(item => item.id);
  console.log("chosed id is:",selectIds.value);
}

const handleSizeChange = () => {
  search()
}

const handleCurrentChange = () => {
  search()
}

const addExprItem = () => {
  employee.value.exprList.push({exprDate: [], begin: '', end: '', company: '', job: ''})
}

const delExprItem = (index) => {
  employee.value.exprList.splice(index, 1);
}

watch(()=>employee.value.exprList, (newObj, oldObj) => {
  if(employee.value.exprList && employee.value.exprList.length > 0){
    employee.value.exprList.forEach((item) => {
      if(!item.exprDate || item.exprDate.length < 2){
        item.begin = '';
        item.end = '';
      }else{
        item.begin = item.exprDate[0];
        item.end = item.exprDate[1];
      }
    })
  }
}, {deep: true})

const save = async () => {

  // validate form
  if(!employeeFormRef.value) return;
  employeeFormRef.value.validate(async (valid)=>{
    if(valid){
      // pass

      let result;
      if (employee.value.id) {
        result = await updateApt(employee.value);
      }else{
        result = await addApi(employee.value);
      }

      if(result.code){
        ElMessage.success('Employee saved successfully');
        dialogVisible.value = false;
        search();
      }else{
        ElMessage.error(result.msg);
      }
    }else{
      ElMessage.error('something wrong with input info.');

    }
  })
}

const clear = ()=>{
  searchEmp.value = {
    name: '',
    gender: '',
    date: [],
    begin: '',
    end: ''
  }
  search()
}

// clarify token
const token = ref('')

onMounted(async () => {
  search();

  const result = await queryAllDepts();
  if(result.code){
    deptList.value = result.data;
  }

  getToken();
})

const getToken = () => {
  const loginUser = JSON.parse(localStorage.getItem('loginUser'));
  if(loginUser && loginUser.token){
    token.value = loginUser.token;
  }
}



</script>

<template>

<!-- <div>
  <el-input v-model="a" placeholder="Type here to test watch"></el-input>
  <p>Value of a: {{ a }}</p>
</div> -->

  
  <h1>Employee Management</h1><br>
  {{ searchEmp }}
  <el-form :inline="true" :model="searchEmp">
    <el-form-item label="Name">
      <el-input v-model="searchEmp.name" placeholder="emp name"></el-input>
    </el-form-item>

    <el-form-item label="Gender">
      <el-select v-model="searchEmp.gender" placeholder="please select">
        <el-option label="male" value="1"></el-option>
        <el-option label="female" value="2"></el-option>
      </el-select>
    </el-form-item>

    <el-form-item label="entry date">
      <el-date-picker
        v-model="searchEmp.date"
        type="daterange"
        range-separator="to"
        start-placeholder="start date"
        end-placeholder="end date"
        value-format="YYYY-MM-DD"
      ></el-date-picker>
    </el-form-item>

      <el-form-item>
        <el-button type="primary" @click="search">search</el-button>
        <el-button @click="clear">clear</el-button>
      </el-form-item>
  </el-form>

  <el-button type="primary" @click="addEmp"> + add emp</el-button>
  <el-button type="danger" @click="deleteByIds"> - delete all</el-button>
  <br><br>


  <!-- table -->
  <div class="container">
  <el-table :data="empList" border style="width: 100%" @selection-change="handleSlectionChange">
    <el-table-column type="selection" width="55" align="center"></el-table-column>
    <el-table-column prop="name" label="name" width="100" align="center"></el-table-column>
    <el-table-column label="gender" width="80" align="center">
      <template #default="scope" >
        {{ scope.row.gender == 1 ? 'male' : 'female' }}
      </template>
    </el-table-column>
    <el-table-column label="icon" width="180" align="center">
      <template #default="scope" >
        <img :src="scope.row.image" alt="Avatar" class="avatar" />
      </template>
    </el-table-column>
    <el-table-column prop="deptName" label="dept Name" width="170" align="center"></el-table-column>
    <el-table-column label="job" width="120" align="center">
      <template #default="scope">
          <span v-if="scope.row.job == 1">head master</span>
          <span v-else-if="scope.row.job == 2">lecturer</span>
          <span v-else-if="scope.row.job == 3">employ manager</span>
          <span v-else-if="scope.row.job == 4">lecture manager</span>
          <span v-else-if="scope.row.job == 5">consultant</span>
          <span v-else>other</span>
        </template>
    </el-table-column>
    <el-table-column prop="entryDate" label="entry date" width="180" align="center"></el-table-column>
    <el-table-column prop="updateTime" label="update time" width="210" align="center"></el-table-column>
    <el-table-column label="operation" fixed="right" align="center">
      <template #default="scope">
        <el-button size="small" type="primary" @click="edit(scope.row.id)">edit</el-button>
        <el-button size="small" type="danger" @click="deleteById(scope.row.id)">delete</el-button>
      </template>
    </el-table-column>
  </el-table>
  </div>


  <br>

  <!-- page -->
  <el-pagination
    @size-change="handleSizeChange"
    @current-change="handleCurrentChange"
    v-model:current-page="currentPage"
    v-model:page-size="pageSize"
    :page-sizes="[5, 10, 20, 30, 40]"
    layout="total, sizes, prev, pager, next, jumper"
    :total="total"
  >
  </el-pagination>


  <!-- add/edit emp dialog -->
  <el-dialog v-model="dialogVisible" :title="dialogTitle">
      <el-form ref="employeeFormRef" :model="employee" :rules="rules" label-width="80px">
        <!-- basic info -->
        <!-- 1st -->
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="username" prop="username">
              <el-input v-model="employee.username" placeholder="username,2-20 char"></el-input>
            </el-form-item>
          </el-col>
          
          <el-col :span="12">
            <el-form-item label="name" prop="name">
              <el-input v-model="employee.name" placeholder="name,2-10 char"></el-input>
            </el-form-item>
          </el-col>
        </el-row>

        <!-- 2nd -->
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="gender" prop="gender">
              <el-select v-model="employee.gender" placeholder="please choose gender" style="width: 100%;">
                <!-- g.name to show the value, g.value to transfer this value to backend if necessary -->
                <el-option v-for="g in genders" :key="g.name" :label="g.name" :value="g.value"></el-option>
              </el-select>
            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item label="Tel" prop="phone">
              <el-input v-model="employee.phone" placeholder="please input employee Tel"></el-input>
            </el-form-item>
          </el-col>
        </el-row>

        <!-- 3rd -->
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="job">
              <el-select v-model="employee.job" placeholder="please choose job" style="width: 100%;">
                <el-option v-for="j in jobs" :key="j.name" :label="j.name" :value="j.value"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="salary">
              <el-input v-model="employee.salary" placeholder="input employee salary"></el-input>
            </el-form-item>
          </el-col>
        </el-row>

        <!-- 4th -->
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="department">
              <el-select v-model="employee.deptId" placeholder="please select dept" style="width: 100%;">
                <el-option v-for="dept in deptList" :key="dept.id" :label="dept.name" :value="dept.id"></el-option>
                
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="entry date">
              <el-date-picker v-model="employee.entryDate" type="date" style="width: 100%;" placeholder="select date" format="YYYY-MM-DD" value-format="YYYY-MM-DD"></el-date-picker>
            </el-form-item>
          </el-col>
        </el-row>

        <!-- 5th -->
        <el-row :gutter="20">
          <el-col :span="24">
            <el-form-item label="icon">
              <el-upload
                class="avatar-uploader"
                action="/api/upload"
                :headers="{'token':token}"
                :show-file-list="false"
                :on-success="handleAvatarSuccess"
                :before-upload="beforeAvatarUpload"
                >
                <img v-if="employee.image" :src="employee.image" class="avatar" />
                <el-icon v-else class="avatar-uploader-icon"><Plus /></el-icon>
              </el-upload>
            </el-form-item>
          </el-col>
        </el-row>
        

        <!-- working experience -->
        <!-- emp expr -->
        <el-row :gutter="10">
          <el-col :span="24">
            <el-form-item label="experience">
              <el-button type="success" size="small" @click="addExprItem">+ add experience</el-button>
            </el-form-item>
          </el-col>
        </el-row>
        
        <!-- 7th ...  working experience -->
        <el-row :gutter="3" v-for="(expr, index) in employee.exprList">
          <el-col :span="10">
            <el-form-item size="small" label="time" label-width="80px">
              <el-date-picker type="daterange" v-model="expr.exprDate" range-separator="to" start-placeholder="start" end-placeholder="end" format="YYYY-MM-DD" value-format="YYYY-MM-DD" ></el-date-picker>
            </el-form-item>
          </el-col>

          <el-col :span="6">
            <el-form-item size="small" label="company" label-width="60px">
              <el-input placeholder="please input company" v-model="expr.company"></el-input>
            </el-form-item>
          </el-col>

          <el-col :span="6">
            <el-form-item size="small" label="job" label-width="60px">
              <el-input placeholder="please input job" v-model="expr.job"></el-input>
            </el-form-item>
          </el-col>

          <el-col :span="2">
            <el-form-item size="small" label-width="0px">
              <el-button type="danger" @click="delExprItem(index)">delete</el-button>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      
        <!-- confirm button  -->
        <template #footer>
          <span class="dialog-footer">
            <el-button @click="dialogVisible = false">cancel</el-button>
            <el-button type="primary" @click="save">save</el-button>
          </span>
        </template>

    </el-dialog>

   

</template>

<style scoped>
.avatar {
  height: 40px;
}
.avatar-uploader .avatar {
  width: 78px;
  height: 78px;
  display: block;
}
.avatar-uploader .el-upload {
  border: 1px dashed var(--el-border-color);
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: var(--el-transition-duration-fast);
}

.avatar-uploader .el-upload:hover {
  border-color: var(--el-color-primary);
}

.el-icon.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 78px;
  height: 78px;
  text-align: center;
  /* add grey dotted line to the border */
  border: 1px dashed var(--el-border-color);
}
</style>