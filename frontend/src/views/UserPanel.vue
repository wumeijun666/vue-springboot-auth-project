<template>
  <div class="user-panel">
    <el-card>
      <template #header>
        <div class="card-header">
          <el-icon><Avatar /></el-icon>
          <span>用户面板</span>
        </div>
      </template>
      
      <el-alert
        title="用户权限"
        description="您当前是普通用户，可以查看和管理个人信息，使用基本功能。"
        type="info"
        :closable="false"
        show-icon
        style="margin-bottom: 20px;"
      />
      
      <div class="user-content">
        <el-row :gutter="20">
          <el-col :span="8">
            <el-card class="feature-card" shadow="hover" @click="$router.push('/profile')">
              <div class="feature-content">
                <div class="feature-icon primary">
                  <el-icon><User /></el-icon>
                </div>
                <div class="feature-info">
                  <h3>个人资料</h3>
                  <p>查看和编辑您的个人信息，包括用户名、邮箱等。</p>
                </div>
              </div>
            </el-card>
          </el-col>
          
          <el-col :span="8">
            <el-card class="feature-card" shadow="hover">
              <div class="feature-content">
                <div class="feature-icon success">
                  <el-icon><Document /></el-icon>
                </div>
                <div class="feature-info">
                  <h3>我的内容</h3>
                  <p>管理您创建和发布的所有内容，包括文章、评论等。</p>
                </div>
              </div>
            </el-card>
          </el-col>
          
          <el-col :span="8">
            <el-card class="feature-card" shadow="hover">
              <div class="feature-content">
                <div class="feature-icon warning">
                  <el-icon><Setting /></el-icon>
                </div>
                <div class="feature-info">
                  <h3>账户设置</h3>
                  <p>修改密码、设置偏好、管理隐私和安全设置。</p>
                </div>
              </div>
            </el-card>
          </el-col>
        </el-row>
        
        <div class="user-stats" style="margin-top: 30px;">
          <h3>个人统计</h3>
          <el-row :gutter="20">
            <el-col :span="6">
              <el-card class="stat-card">
                <div class="stat-content">
                  <div class="stat-number">{{ userStats.loginDays }}</div>
                  <div class="stat-label">登录天数</div>
                </div>
              </el-card>
            </el-col>
            <el-col :span="6">
              <el-card class="stat-card">
                <div class="stat-content">
                  <div class="stat-number">{{ userStats.posts }}</div>
                  <div class="stat-label">发布内容</div>
                </div>
              </el-card>
            </el-col>
            <el-col :span="6">
              <el-card class="stat-card">
                <div class="stat-content">
                  <div class="stat-number">{{ userStats.comments }}</div>
                  <div class="stat-label">评论数</div>
                </div>
              </el-card>
            </el-col>
            <el-col :span="6">
              <el-card class="stat-card">
                <div class="stat-content">
                  <div class="stat-number">{{ userStats.likes }}</div>
                  <div class="stat-label">获得点赞</div>
                </div>
              </el-card>
            </el-col>
          </el-row>
        </div>
        
        <div class="quick-actions" style="margin-top: 30px;">
          <h3>快捷操作</h3>
          <el-row :gutter="15">
            <el-col :span="4">
              <el-button type="primary" style="width: 100%;" @click="createPost">
                <el-icon><EditPen /></el-icon>
                创建内容
              </el-button>
            </el-col>
            <el-col :span="4">
              <el-button type="success" style="width: 100%;" @click="viewMessages">
                <el-icon><Message /></el-icon>
                查看消息
              </el-button>
            </el-col>
            <el-col :span="4">
              <el-button type="warning" style="width: 100%;" @click="updateProfile">
                <el-icon><User /></el-icon>
                更新资料
              </el-button>
            </el-col>
            <el-col :span="4">
              <el-button type="info" style="width: 100%;" @click="viewHistory">
                <el-icon><Clock /></el-icon>
                浏览历史
              </el-button>
            </el-col>
            <el-col :span="4">
              <el-button type="danger" style="width: 100%;" @click="changePassword">
                <el-icon><Lock /></el-icon>
                修改密码
              </el-button>
            </el-col>
            <el-col :span="4">
              <el-button style="width: 100%;" @click="accountSettings">
                <el-icon><Setting /></el-icon>
                账户设置
              </el-button>
            </el-col>
          </el-row>
        </div>
        
        <div class="recent-activity" style="margin-top: 30px;">
          <h3>最近活动</h3>
          <el-timeline>
            <el-timeline-item
              v-for="activity in recentActivities"
              :key="activity.id"
              :timestamp="activity.time"
              :type="activity.type"
            >
              {{ activity.description }}
            </el-timeline-item>
          </el-timeline>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { 
  Avatar, 
  User, 
  Document, 
  Setting, 
  EditPen, 
  Message, 
  Clock, 
  Lock 
} from '@element-plus/icons-vue'

const router = useRouter()

const userStats = reactive({
  loginDays: 45,
  posts: 12,
  comments: 87,
  likes: 156
})

const recentActivities = ref([
  {
    id: 1,
    time: '2024-01-15 10:30',
    type: 'primary',
    description: '登录系统'
  },
  {
    id: 2,
    time: '2024-01-15 09:45',
    type: 'success',
    description: '更新了个人资料'
  },
  {
    id: 3,
    time: '2024-01-14 16:20',
    type: 'warning',
    description: '发布了一篇新文章'
  },
  {
    id: 4,
    time: '2024-01-14 14:15',
    type: 'info',
    description: '点赞了一篇文章'
  },
  {
    id: 5,
    time: '2024-01-13 11:30',
    type: 'primary',
    description: '修改了账户密码'
  }
])

const createPost = () => {
  ElMessage.info('创建内容功能开发中...')
}

const viewMessages = () => {
  ElMessage.info('消息功能开发中...')
}

const updateProfile = () => {
  router.push('/profile')
}

const viewHistory = () => {
  ElMessage.info('浏览历史功能开发中...')
}

const changePassword = () => {
  ElMessage.info('修改密码功能开发中...')
}

const accountSettings = () => {
  ElMessage.info('账户设置功能开发中...')
}
</script>

<style scoped>
.user-panel {
  max-width: 1200px;
  margin: 0 auto;
}

.card-header {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 500;
  font-size: 16px;
}

.user-content {
  padding: 10px 0;
}

.feature-card {
  height: 150px;
  cursor: pointer;
  transition: transform 0.2s;
}

.feature-card:hover {
  transform: translateY(-2px);
}

.feature-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  height: 100%;
  justify-content: center;
}

.feature-icon {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 20px;
  margin-bottom: 10px;
}

.feature-icon.primary {
  background-color: #409eff;
}

.feature-icon.success {
  background-color: #67c23a;
}

.feature-icon.warning {
  background-color: #e6a23c;
}

.feature-info h3 {
  margin: 0 0 8px 0;
  color: #333;
  font-size: 16px;
}

.feature-info p {
  margin: 0;
  color: #666;
  font-size: 13px;
  line-height: 1.3;
}

.user-stats h3,
.quick-actions h3,
.recent-activity h3 {
  color: #333;
  margin-bottom: 15px;
  font-weight: 500;
}

.stat-card {
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.stat-content {
  text-align: center;
}

.stat-number {
  font-size: 24px;
  font-weight: bold;
  color: #409eff;
}

.stat-label {
  color: #666;
  font-size: 14px;
  margin-top: 5px;
}
</style>