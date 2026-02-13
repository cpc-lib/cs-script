<template>
  <div>
    <!-- 添加按钮 -->
    <el-button type="primary" @click="dialogVisible = true">添加新用户</el-button>
    <!-- 用户的表格 -->
    <el-table :data="userList" stripe border>
      <!-- 这是索引列 -->
      <el-table-column type="index" label="#"></el-table-column>
      <!-- 渲染用户名这一列 -->
      <el-table-column label="姓名" prop="name"></el-table-column>
      <el-table-column label="年龄" prop="age"></el-table-column>
      <el-table-column label="头衔" prop="position"></el-table-column>
      <el-table-column label="创建时间">
        <template #default="scope">
          <!--          全局过滤器处理事件格式显示-->
          {{ dateFormat(scope.row.addtime) }}
        </template>
      </el-table-column>
      <el-table-column label="操作">
        <template v-slot="{ row }">
          <div>
            <router-link :to="'/users/' + row.id">详情</router-link>&nbsp;
            <el-button plain @click="onRemove(row.id)">删除</el-button>
          </div>
        </template>
      </el-table-column>
    </el-table>

    <!-- 添加用户的对话框 -->
    <el-dialog title="添加新用户" v-model="dialogVisible" width="50%" @close="resetForm(ruleFormRef)">
      <!-- 添加用户的表单 -->
      <el-form :model="ruleForm" label-width="80px" :rules="formRules" ref="ruleFormRef">
        <!-- 采集用户的姓名 -->
        <el-form-item label="用户姓名" prop="name">
          <el-input v-model="ruleForm.name"></el-input>
        </el-form-item>
        <el-form-item label="用户年龄" prop="age">
          <el-input v-model.number="ruleForm.age"></el-input>
        </el-form-item>
        <el-form-item label="用户头衔" prop="position">
          <el-input v-model="ruleForm.position"></el-input>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="submitForm(ruleFormRef)">确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import type { FormInstance, FormRules } from 'element-plus'
import { ElMessage, ElMessageBox } from 'element-plus'
import axios from 'axios'

const dialogVisible = ref(false)


const dateFormat = computed(() => {
  return function(publishTime) {
    console.log(publishTime)
    const dt = new Date(publishTime)
    const y = dt.getFullYear()
    const m = padZeros(dt.getMonth() + 1)
    const d = padZeros(dt.getDate())
    const hh = padZeros(dt.getHours())
    const mm = padZeros(dt.getMinutes())
    const ss = padZeros(dt.getSeconds())
    return `${y}-${m}-${d} ${hh}:${mm}:${ss}`
  }
})

function padZeros(n) {
  return n > 9 ? n : '0' + n
}

const userList = ref([])


//表单验证规则接口
interface RuleForm {
  name: string
  age: number
  position: string
}

//规则表单
const ruleForm = reactive<RuleForm>({
  name: '',
  age: 0,
  position: ''
})


const ruleFormRef = ref<FormInstance>()

const checkAge = (rule: any, value: any, callback: any) => {
  if (!!Number.isInteger(value.age)) {
    return callback(new Error('请填写整数！'))
  }

  if (!Number.isInteger(value)) {
    callback(new Error('Please input digits'))
  } else {
    if (value > 100 || value < 1) {
      callback(new Error('年龄必须在 1 到 100 之间！'))
    } else {
      callback()
    }
  }
  // setTimeout(() => {
  //
  // }, 1000)
}


//规则校验
const formRules = reactive<FormRules<RuleForm>>(
  {
    name: [
      { required: true, message: '姓名是必填项', trigger: 'blur' },
      { min: 1, max: 15, message: '长度在 1 到 15 个字符', trigger: 'blur' }
    ],
    age: [
      { required: true, message: '年龄是必填项', trigger: 'blur' },
      { validator: checkAge, trigger: 'blur' }
    ],
    position: [
      { required: true, message: '头衔是必填项', trigger: 'blur' },
      { min: 1, max: 10, message: '长度在 1 到 10 个字符', trigger: 'blur' }
    ]
  }
)


onMounted(() => {
  getUserList()
})

async function getUserList() {
  const { data: res } = await axios.get('/api/users')
  if (res.code !== 0) return console.log('用户列表数据获取失败！')
  userList.value = res.data
  console.log(userList.value)
}



const submitForm = (formEl: FormInstance | undefined) => {
  if (!formEl) return
  formEl.validate(async (valid, fields) => {
    if (valid) {
      try {
        //JSON.stringify(ruleForm)/ruleForm
        const { data: res } = await axios.post('/api/users', rulForm, {
          headers: {
            'Content-Type': 'application/json'
          }
        })
        if (res.code !== 0) {
          ElMessage({
            type: 'error',
            message: '添加用户失败！'
          })
        } else {
          ElMessage({
            type: 'success',
            message: '添加用户成功！'
          })
        }
      } catch (error) {
        console.log('error msg:' + error)
      }
      dialogVisible.value = false
      getUserList()
    } else {
      console.log('failed to commit', fields)
    }
  })
}

const resetForm = (formEl: FormInstance | undefined) => {
  if (!formEl) return
  formEl.resetFields()
}


// 点击了删除的链接
async function onRemove(id) {
  ElMessageBox.confirm(
    '此操作将永久删除该用户, 是否继续?', '提示',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }
  )
    .then(async () => {
      const { data: res } = await axios.delete('/api/users/' + id)
      if (res.code !== 0) {
        ElMessage({
          type: 'error',
          message: '删除失败！'
        })
      } else {
        ElMessage({
          type: 'success',
          message: '删除成功'
        })
      }
    })
    .catch(() => {
      ElMessage({
        type: 'info',
        message: '取消了删除！'
      })
    })
  getUserList()
}


</script>

<style scoped lang="less">
.el-table {
  margin-top: 15px;
}
</style>
