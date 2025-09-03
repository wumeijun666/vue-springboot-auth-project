<template>
  <div class="dashboard">
    <div class="welcome-section">
      <el-card class="welcome-card">
        <div class="welcome-content">
          <h2>欢迎回来，{{ authStore.user?.firstName }} {{ authStore.user?.lastName }}！</h2>
          <p>当前角色：<el-tag v-for="role in userRoles" :key="role" type="primary" style="margin-right: 8px;">{{ getRoleDisplayName(role) }}</el-tag></p>
        </div>
      </el-card>
    </div>

    <div class="stats-section">
      <el-row :gutter="20">
        <el-col :span="6">
          <el-card class="stats-card">
            <div class="stats-content">
              <div class="stats-icon">
                <el-icon><User /></el-icon>
              </div>
              <div class="stats-info">
                <div class="stats-number">1</div>
                <div class="stats-label">用户总数</div>
              </div>
            </div>
          </el-card>
        </el-col>
        
        <el-col :span="6">
          <el-card class="stats-card">
            <div class="stats-content">
              <div class="stats-icon online">
                <el-icon><Checked /></el-icon>
              </div>
              <div class="stats-info">
                <div class="stats-number">{{ authStore.isLoggedIn ? 1 : 0 }}</div>
                <div class="stats-label">在线用户</div>
              </div>
            </div>
          </el-card>
        </el-col>
        
        <el-col :span="6">
          <el-card class="stats-card">
            <div class="stats-content">
              <div class="stats-icon success">
                <el-icon><Connection /></el-icon>
              </div>
              <div class="stats-info">
                <div class="stats-number">{{ userRoles.length }}</div>
                <div class="stats-label">用户角色</div>
              </div>
            </div>
          </el-card>
        </el-col>
        
        <el-col :span="6">
          <el-card class="stats-card">
            <div class="stats-content">
              <div class="stats-icon warning">
                <el-icon><Setting /></el-icon>
              </div>
              <div class="stats-info">
                <div class="stats-number">{{ getPermissionCount() }}</div>
                <div class="stats-label">权限数量</div>
              </div>
            </div>
          </el-card>
        </el-col>
      </el-row>
    </div>

    <div class="content-section">
      <el-row :gutter="20">
        <el-col :span="12">
          <el-card>
            <template #header>
              <div class="card-header">
                <span>快速操作</span>
              </div>
            </template>
            <div class="quick-actions">
              <el-button type="primary" @click="$router.push('/profile')">
                <el-icon><User /></el-icon>
                查看个人资料
              </el-button>
              
              <el-button type="success" v-if="authStore.isUser" @click="$router.push('/user')">
                <el-icon><Avatar /></el-icon>
                用户面板
              </el-button>
              
              <el-button type="warning" v-if="authStore.isModerator" @click="$router.push('/moderator')">
                <el-icon><Tools /></el-icon>
                管理员面板
              </el-button>
              
              <el-button type="danger" v-if="authStore.isAdmin" @click="$router.push('/admin')">
                <el-icon><Setting /></el-icon>
                超级管理员
              </el-button>
            </div>
          </el-card>
        </el-col>
        
        <el-col :span="12">
          <el-card>
            <template #header>
              <div class="card-header">
                <span>系统信息</span>
              </div>
            </template>
            <div class="system-info">
              <div class="info-item">
                <span class="info-label">用户名：</span>
                <span class="info-value">{{ authStore.user?.username }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">邮箱：</span>
                <span class="info-value">{{ authStore.user?.email }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">登录状态：</span>
                <el-tag :type="authStore.isLoggedIn ? 'success' : 'danger'">
                  {{ authStore.isLoggedIn ? '已登录' : '未登录' }}
                </el-tag>
              </div>
              <div class="info-item">
                <span class="info-label">当前时间：</span>
                <span class="info-value">{{ currentTime }}</span>
              </div>
            </div>
          </el-card>
        </el-col>
      </el-row>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { User, Checked, Connection, Setting, Avatar, Tools } from '@element-plus/icons-vue'
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()

const currentTime = ref('')

const userRoles = computed(() => {
  return authStore.user?.roles || []
})

const getRoleDisplayName = (role) => {
  const roleMap = {
    'ROLE_ADMIN': '超级管理员',
    'ROLE_MODERATOR': '管理员',
    'ROLE_USER': '普通用户'
  }
  return roleMap[role] || role
}

const getPermissionCount = () => {
  let count = 0
  if (authStore.isAdmin) count += 4
  else if (authStore.isModerator) count += 2
  else if (authStore.isUser) count += 1
  return count
}

const updateTime = () => {
  currentTime.value = new Date().toLocaleString('zh-CN')
}

let timeInterval

onMounted(() => {
  updateTime()
  timeInterval = setInterval(updateTime, 1000)
})

onUnmounted(() => {
  if (timeInterval) {
    clearInterval(timeInterval)
  }
})
</script>

<style scoped>
.dashboard {
  max-width: 1200px;
  margin: 0 auto;
}

.welcome-section {
  margin-bottom: 20px;
}

.welcome-card {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
}

.welcome-card :deep(.el-card__body) {
  padding: 30px;
}

.welcome-content h2 {
  color: white;
  margin: 0 0 10px 0;
  font-weight: 500;
}

.welcome-content p {
  color: rgba(255, 255, 255, 0.9);
  margin: 0;
  font-size: 16px;
}

.stats-section {
  margin-bottom: 20px;
}

.stats-card {
  height: 120px;
}

.stats-content {
  display: flex;
  align-items: center;
  height: 100%;
}

.stats-icon {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #409eff;
  color: white;
  font-size: 24px;
  margin-right: 15px;
}

.stats-icon.online {
  background-color: #67c23a;
}

.stats-icon.success {
  background-color: #e6a23c;
}

.stats-icon.warning {
  background-color: #f56c6c;
}

.stats-info {
  flex: 1;
}

.stats-number {
  font-size: 24px;
  font-weight: bold;
  color: #333;
}

.stats-label {
  color: #666;
  font-size: 14px;
  margin-top: 5px;
}

.content-section {
  margin-bottom: 20px;
}

.card-header {
  font-weight: 500;
}

.quick-actions {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.quick-actions .el-button {
  justify-content: flex-start;
}

.system-info {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.info-item {
  display: flex;
  align-items: center;
}

.info-label {
  color: #666;
  margin-right: 10px;
  min-width: 80px;
}

.info-value {
  color: #333;
  font-weight: 500;
}
</style>