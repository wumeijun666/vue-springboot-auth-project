<template>
  <div class="moderator-panel">
    <el-card>
      <template #header>
        <div class="card-header">
          <el-icon><Tools /></el-icon>
          <span>管理员面板</span>
        </div>
      </template>
      
      <el-alert
        title="管理员权限"
        description="您拥有中级管理权限，可以管理普通用户和进行内容审核。"
        type="warning"
        :closable="false"
        show-icon
        style="margin-bottom: 20px;"
      />
      
      <div class="moderator-content">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-card class="feature-card" shadow="hover">
              <div class="feature-content">
                <div class="feature-icon warning">
                  <el-icon><User /></el-icon>
                </div>
                <div class="feature-info">
                  <h3>用户管理</h3>
                  <p>管理普通用户账户，查看用户信息，处理用户相关事务。</p>
                  <el-button type="warning" size="small" style="margin-top: 10px;">
                    用户管理
                  </el-button>
                </div>
              </div>
            </el-card>
          </el-col>
          
          <el-col :span="12">
            <el-card class="feature-card" shadow="hover">
              <div class="feature-content">
                <div class="feature-icon primary">
                  <el-icon><Document /></el-icon>
                </div>
                <div class="feature-info">
                  <h3>内容审核</h3>
                  <p>审核用户提交的内容，处理举报和违规内容。</p>
                  <el-button type="primary" size="small" style="margin-top: 10px;">
                    内容审核
                  </el-button>
                </div>
              </div>
            </el-card>
          </el-col>
        </el-row>
        
        <div class="management-section" style="margin-top: 30px;">
          <h3>管理功能</h3>
          <el-row :gutter="15">
            <el-col :span="4">
              <el-button type="warning" style="width: 100%;" @click="handleUserManagement">
                <el-icon><User /></el-icon>
                用户管理
              </el-button>
            </el-col>
            <el-col :span="4">
              <el-button type="primary" style="width: 100%;" @click="handleContentReview">
                <el-icon><Document /></el-icon>
                内容审核
              </el-button>
            </el-col>
            <el-col :span="4">
              <el-button type="info" style="width: 100%;" @click="handleReports">
                <el-icon><Warning /></el-icon>
                举报处理
              </el-button>
            </el-col>
            <el-col :span="4">
              <el-button type="success" style="width: 100%;" @click="handleStatistics">
                <el-icon><DataLine /></el-icon>
                数据统计
              </el-button>
            </el-col>
            <el-col :span="4">
              <el-button type="danger" style="width: 100%;" @click="handleNotifications">
                <el-icon><Bell /></el-icon>
                消息通知
              </el-button>
            </el-col>
            <el-col :span="4">
              <el-button style="width: 100%;" @click="handleSettings">
                <el-icon><Setting /></el-icon>
                设置
              </el-button>
            </el-col>
          </el-row>
        </div>
        
        <div class="pending-tasks" style="margin-top: 30px;">
          <h3>待处理任务</h3>
          <el-table :data="pendingTasks" style="width: 100%">
            <el-table-column type="selection" width="55" />
            <el-table-column prop="id" label="ID" width="80" />
            <el-table-column prop="type" label="类型" width="120">
              <template #default="scope">
                <el-tag :type="getTaskTypeColor(scope.row.type)">
                  {{ scope.row.type }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="description" label="描述" />
            <el-table-column prop="user" label="相关用户" width="120" />
            <el-table-column prop="priority" label="优先级" width="100">
              <template #default="scope">
                <el-tag :type="getPriorityColor(scope.row.priority)">
                  {{ scope.row.priority }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="createTime" label="创建时间" width="180" />
            <el-table-column label="操作" width="200">
              <template #default="scope">
                <el-button type="primary" size="small" @click="handleTask(scope.row)">
                  处理
                </el-button>
                <el-button type="danger" size="small" @click="ignoreTask(scope.row)">
                  忽略
                </el-button>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import { 
  Tools, 
  User, 
  Document, 
  Warning, 
  DataLine, 
  Bell, 
  Setting 
} from '@element-plus/icons-vue'

const pendingTasks = ref([
  {
    id: 1,
    type: '用户举报',
    description: '用户违反社区规定，发布不当内容',
    user: 'testuser',
    priority: '高',
    createTime: '2024-01-15 09:30:00'
  },
  {
    id: 2,
    type: '内容审核',
    description: '新发布的文章需要审核',
    user: 'author1',
    priority: '中',
    createTime: '2024-01-15 09:15:00'
  },
  {
    id: 3,
    type: '账户异常',
    description: '用户账户出现异常登录行为',
    user: 'user123',
    priority: '高',
    createTime: '2024-01-15 08:45:00'
  },
  {
    id: 4,
    type: '权限申请',
    description: '用户申请提升账户权限',
    user: 'applicant',
    priority: '低',
    createTime: '2024-01-15 08:20:00'
  }
])

const getTaskTypeColor = (type) => {
  const colorMap = {
    '用户举报': 'danger',
    '内容审核': 'warning',
    '账户异常': 'danger',
    '权限申请': 'info'
  }
  return colorMap[type] || 'info'
}

const getPriorityColor = (priority) => {
  const colorMap = {
    '高': 'danger',
    '中': 'warning',
    '低': 'info'
  }
  return colorMap[priority] || 'info'
}

const handleUserManagement = () => {
  ElMessage.info('用户管理功能开发中...')
}

const handleContentReview = () => {
  ElMessage.info('内容审核功能开发中...')
}

const handleReports = () => {
  ElMessage.info('举报处理功能开发中...')
}

const handleStatistics = () => {
  ElMessage.info('数据统计功能开发中...')
}

const handleNotifications = () => {
  ElMessage.info('消息通知功能开发中...')
}

const handleSettings = () => {
  ElMessage.info('设置功能开发中...')
}

const handleTask = (task) => {
  ElMessage.success(`开始处理任务: ${task.description}`)
}

const ignoreTask = (task) => {
  ElMessage.warning(`已忽略任务: ${task.description}`)
}
</script>

<style scoped>
.moderator-panel {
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

.moderator-content {
  padding: 10px 0;
}

.feature-card {
  height: 180px;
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
  width: 60px;
  height: 60px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 24px;
  margin-bottom: 15px;
}

.feature-icon.warning {
  background-color: #e6a23c;
}

.feature-icon.primary {
  background-color: #409eff;
}

.feature-info h3 {
  margin: 0 0 10px 0;
  color: #333;
  font-size: 18px;
}

.feature-info p {
  margin: 0;
  color: #666;
  font-size: 14px;
  line-height: 1.4;
}

.management-section h3,
.pending-tasks h3 {
  color: #333;
  margin-bottom: 15px;
  font-weight: 500;
}
</style>