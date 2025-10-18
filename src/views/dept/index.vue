<script setup>
import axios from 'axios';
// import { de } from 'element-plus/es/locales.mjs';
import { ref, onMounted } from 'vue';
import { queryAllApi, addDeptApi, searchByIdApi, updateApi, deleteDeptApi } from '@/api/dept';
import { ElMessage, ElMessageBox } from 'element-plus';


const deptList= ref([]);

// query all departments
const queryAll = async () =>{
  const result = await queryAllApi();
  deptList.value = result.data;
}

// edit depart - dislay data by Id
const handleEdit = async (id) => {
  console.log(`Edit item with ID ${id}`);
  // change dialog title
  formTitle.value = 'Edit Department';
  // show dialog
  showDialog.value = true;
  // get department data by Id
  const result = await searchByIdApi(id);
  // search and show data in form
  if(result.code){
    // deptForm.value is still a obj, so we get all data from result.data
    // deptForm.value = result.data;

    // in this case, we cannot get id value
    // deptForm.value.name = result.data.name; // set name
    
    deptForm.value = {
      id: result.data.id,
      name: result.data.name
    };
  }
};

// delete dept - delete data by Id
const handleDelete = (id) => {
  console.log(`Delete item with ID ${id}`);
  // need a confirmation dialog before deleting
  ElMessageBox.confirm('Are you sure to delete this department?', 'Warning', {
    confirmButtonText: 'OK',
    cancelButtonText: 'cancel',
    type: 'warning',
  }).then(async () => {
    // delete department
    const result = await deleteDeptApi(id);
    if(result.code){
      ElMessage.success("delete department successfully");
      // refresh department list
      queryAll();
    } else {
      ElMessage.error(result.msg);
    }
  })
    
};

const formTitle = ref('')

// add new department
const add = () => {
  formTitle.value = 'Add New Department';
  showDialog.value = true;
  deptForm.value = {name: ''} // reset form
}

// by default, adding new department dialog is hidden
const showDialog = ref(false);

const deptForm = ref({name: ''});

// form validation rules
const formRules = ref({
  name: [
    { required: true, message: 'input dept name', trigger: 'blur' },
    { min: 2, max: 10, message: 'length should between [2,10]', trigger: 'blur' }
  ]
})

// reference to the form for validation
const deptFormRef = ref(null);

// reset form, otherwise, when you add new department, 
// the form will still show the previous data
const resetForm = () => {
  deptFormRef.value.resetFields();
}

const save = async () => {
  await deptFormRef.value.validate(
    // in this time, valid is a parameter
    async valid => {
      if(!valid) return;

      let result = null;
      if(deptForm.value.id){
        // update existing department
        result = await updateApi(deptForm.value);
      } else {
        // add new department
        result = await addDeptApi(deptForm.value);
      }
      if(result.code){
        ElMessage.success("add new department successfully");
        // close dialog
        showDialog.value = false;
        // reset form
        resetForm();
        // refresh department list
        queryAll();
      }else {
        ElMessage.error(result.msg);
      }
    }
  )
}






onMounted(() => {
  queryAll();
});

</script>

<template>
  <h1>department management</h1>

  <!-- button shows right side -->
  <el-button type="primary" @click="add()" style="float: right;"> + add new dept</el-button> <br><br>

  <!-- table display -->
  <el-table :data="deptList" border style="width: 100%;">
  
    <el-table-column type="index" label="index" width="100" align="center"/>
    <el-table-column prop="name" label="dept name" width="300" align="center"/>
    <el-table-column prop="updateTime" label="update time" width="300" align="center"/>
    <el-table-column fixed="right" label="operation" align="center">
      <template #default="scope">
        <el-button size="small" @click="handleEdit(scope.row.id)">change</el-button>
        <el-button size="small" type="danger" @click="handleDelete(scope.row.id)">delete</el-button>
      </template>
    </el-table-column>
  </el-table>

  <!-- add new dept -->
  <el-dialog v-model="showDialog" :title="formTitle" width="30%" @close="resetForm">
    <el-form :model="deptForm" :rules="formRules" ref="deptFormRef">
      <el-form-item label="name" prop="name" label-width="80px">
        <el-input v-model="deptForm.name" autocomplete="off"></el-input>
      </el-form-item>
    </el-form>

    <template #footer>
      <span class="dialog-footer">
        <el-button @click="showDialog = false">cancel</el-button>
        <el-button type="primary" @click="save">save</el-button>
      </span>
    </template>
  </el-dialog>

</template>

<style scoped>

</style>

<style scoped>

</style>
