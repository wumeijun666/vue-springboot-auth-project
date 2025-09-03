<template>
  <div class="profile">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>个人资料</span>
        </div>
      </template>
      
      <div class="profile-content">
        <div class="avatar-section">
          <el-avatar :size="100" :src="avatarUrl">
            {{ authStore.user?.firstName?.charAt(0) || 'U' }}
          </el-avatar>
          <el-button type="primary" size="small" style="margin-top: 10px;">
            <el-icon><Camera /></el-icon>
            更换头像
          </el-button>
        </div>
        
        <div class="info-section">
          <el-form
            ref="profileFormRef"
            :model="profileForm"
            :rules="rules"
            label-width="100px"
            @submit.prevent="handleUpdateProfile"
          >
            <el-form-item label="用户名" prop="username">
              <el-input v-model="profileForm.username" disabled />
            </el-form-item>
            
            <el-form-item label="邮箱" prop="email">
              <el-input v-model="profileForm.email" />
            </el-form-item>
            
            <el-form-item label="姓" prop="firstName">
              <el-input v-model="profileForm.firstName" />
            </el-form-item>
            
            <el-form-item label="名" prop="lastName">
              <el-input v-model="profileForm.lastName" />
            </el-form-item>
            
            <el-form-item label="角色">
              <div class="roles-display">
                <el-tag 
                  v-for="role in authStore.user?.roles" 
                  :key="role" 
                  type="primary" 
                  style="margin-right: 8px;"
                >
                  {{ getRoleDisplayName(role) }}
                </el-tag>
              </div>
            </el-form-item>
            
            <el-form-item>
              <el-button type="primary" :loading="loading" @click="handleUpdateProfile">
                保存修改
              </el-button>
              <el-button @click="resetForm">
                重置
              </el-button>
            </el-form-item>
          </el-form>
        </div>
      </div>
    </el-card>
    
    <!-- 权限测试区域 -->
    <el-card style="margin-top: 20px;">
      <template #header>
        <div class="card-header">
          <span>权限测试</span>
        </div>
      </template>
      
      <div class="permission-test">
        <el-row :gutter="20">
          <el-col :span="6">
            <el-button 
              type="info" 
              :loading="testLoading.public"
              @click="testPublicAccess"
              style="width: 100%;"
            >
              公开访问测试
            </el-button>
            <div class="test-result" v-if="testResults.public">
              {{ testResults.public }}
            </div>
          </el-col>
          
          <el-col :span="6">
            <el-button 
              type="primary" 
              :loading="testLoading.user"
              @click="testUserAccess"
              style="width: 100%;"
            >
              用户权限测试
            </el-button>
            <div class="test-result" v-if="testResults.user">
              {{ testResults.user }}
            </div>
          </el-col>
          
          <el-col :span="6">
            <el-button 
              type="warning" 
              :loading="testLoading.moderator"
              @click="testModeratorAccess"
              style="width: 100%;"
            >
              管理员权限测试
            </el-button>
            <div class="test-result" v-if="testResults.moderator">
              {{ testResults.moderator }}
            </div>
          </el-col>
          
          <el-col :span="6">
            <el-button 
              type="danger" 
              :loading="testLoading.admin"
              @click="testAdminAccess"
              style="width: 100%;"
            >
              超级管理员测试
            </el-button>
            <div class="test-result" v-if="testResults.admin">
              {{ testResults.admin }}
            </div>
          </el-col>
        </el-row>
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { Camera } from '@element-plus/icons-vue'
import { useAuthStore } from '@/stores/auth'
import TestService from '@/api/test'

const authStore = useAuthStore()

const profileFormRef = ref()
const loading = ref(false)
const testLoading = reactive({
  public: false,
  user: false,
  moderator: false,
  admin: false
})

const testResults = reactive({
  public: '',
  user: '',
  moderator: '',
  admin: ''
})

const profileForm = reactive({
  username: '',
  email: '',
  firstName: '',
  lastName: ''
})

const avatarUrl = computed(() => {
  return null // 可以在这里设置头像URL
})

const rules = {
  email: [
    { required: true, message: '请输入邮箱', trigger: 'blur' },
    { type: 'email', message: '请输入正确的邮箱格式', trigger: 'blur' }
  ],
  firstName: [
    { required: true, message: '请输入姓', trigger: 'blur' }
  ],
  lastName: [
    { required: true, message: '请输入名', trigger: 'blur' }
  ]
}

const getRoleDisplayName = (role) => {
  const roleMap = {
    'ROLE_ADMIN': '超级管理员',
    'ROLE_MODERATOR': '管理员',
    'ROLE_USER': '普通用户'
  }
  return roleMap[role] || role
}

const initializeForm = () => {
  if (authStore.user) {
    profileForm.username = authStore.user.username
    profileForm.email = authStore.user.email
    profileForm.firstName = authStore.user.firstName || ''
    profileForm.lastName = authStore.user.lastName || ''
  }
}

const resetForm = () => {
  initializeForm()
}

const handleUpdateProfile = async () => {
  if (!profileFormRef.value) return
  
  await profileFormRef.value.validate(async (valid) => {
    if (valid) {
      loading.value = true
      try {
        // 这里应该调用更新用户信息的API
        // await authStore.updateProfile(profileForm)
        ElMessage.success('个人资料更新成功！')
      } catch (error) {
        console.error('Update profile error:', error)
        ElMessage.error('更新失败，请重试')
      } finally {
        loading.value = false
      }
    }
  })
}

// 权限测试方法
const testPublicAccess = async () => {
  testLoading.public = true
  try {
    const response = await TestService.getPublicContent()
    testResults.public = response.data
    ElMessage.success('公开访问测试成功')
  } catch (error) {
    testResults.public = '访问失败: ' + (error.response?.data?.message || error.message)
    ElMessage.error('公开访问测试失败')
  } finally {
    testLoading.public = false
  }
}

const testUserAccess = async () => {
  testLoading.user = true
  try {
    const response = await TestService.getUserBoard()
    testResults.user = response.data
    ElMessage.success('用户权限测试成功')
  } catch (error) {
    testResults.user = '访问失败: ' + (error.response?.data?.message || error.message)
    ElMessage.error('用户权限测试失败')
  } finally {
    testLoading.user = false
  }
}

const testModeratorAccess = async () => {
  testLoading.moderator = true
  try {
    const response = await TestService.getModeratorBoard()
    testResults.moderator = response.data
    ElMessage.success('管理员权限测试成功')
  } catch (error) {
    testResults.moderator = '访问失败: ' + (error.response?.data?.message || error.message)
    ElMessage.error('管理员权限测试失败')
  } finally {
    testLoading.moderator = false
  }
}

const testAdminAccess = async () => {
  testLoading.admin = true
  try {
    const response = await TestService.getAdminBoard()
    testResults.admin = response.data
    ElMessage.success('超级管理员权限测试成功')
  } catch (error) {
    testResults.admin = '访问失败: ' + (error.response?.data?.message || error.message)
    ElMessage.error('超级管理员权限测试失败')
  } finally {
    testLoading.admin = false
  }
}

onMounted(() => {
  initializeForm()
})
</script>

<style scoped>
.profile {
  max-width: 800px;
  margin: 0 auto;
}

.card-header {
  font-weight: 500;
  font-size: 16px;
}

.profile-content {
  display: flex;
  gap: 40px;
}

.avatar-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 150px;
}

.info-section {
  flex: 1;
}

.roles-display {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.permission-test {
  margin-top: 20px;
}

.test-result {
  margin-top: 10px;
  padding: 10px;
  background-color: #f5f7fa;
  border-radius: 4px;
  font-size: 14px;
  color: #606266;
  min-height: 40px;
  display: flex;
  align-items: center;
  word-break: break-all;
}
</style>