<template>
  <div class="admin-panel">
    <el-card>
      <template #header>
        <div class="card-header">
          <el-icon><Setting /></el-icon>
          <span>超级管理员面板</span>
        </div>
      </template>
      
      <el-alert
        title="超级管理员权限"
        description="您拥有系统的最高权限，可以管理所有用户、角色和权限设置。"
        type="success"
        :closable="false"
        show-icon
        style="margin-bottom: 20px;"
      />
      
      <div class="admin-content">
        <el-row :gutter="20">
          <el-col :span="8">
            <el-card class="feature-card" shadow="hover">
              <div class="feature-content">
                <div class="feature-icon admin">
                  <el-icon><UserFilled /></el-icon>
                </div>
                <div class="feature-info">
                  <h3>用户管理</h3>
                  <p>管理系统中的所有用户账户，包括创建、编辑、删除和角色分配。</p>
                  <el-button type="primary" size="small" style="margin-top: 10px;">
                    进入用户管理
                  </el-button>
                </div>
              </div>
            </el-card>
          </el-col>
          
          <el-col :span="8">
            <el-card class="feature-card" shadow="hover">
              <div class="feature-content">
                <div class="feature-icon warning">
                  <el-icon><Key /></el-icon>
                </div>
                <div class="feature-info">
                  <h3>角色权限</h3>
                  <p>配置系统角色和权限，定义不同角色的访问范围和操作权限。</p>
                  <el-button type="warning" size="small" style="margin-top: 10px;">
                    配置权限
                  </el-button>
                </div>
              </div>
            </el-card>
          </el-col>
          
          <el-col :span="8">
            <el-card class="feature-card" shadow="hover">
              <div class="feature-content">
                <div class="feature-icon success">
                  <el-icon><Monitor /></el-icon>
                </div>
                <div class="feature-info">
                  <h3>系统监控</h3>
                  <p>监控系统运行状态，查看日志记录和系统性能数据。</p>
                  <el-button type="success" size="small" style="margin-top: 10px;">
                    系统监控
                  </el-button>
                </div>
              </div>
            </el-card>
          </el-col>
        </el-row>
        
        <div class="stats-section" style="margin-top: 30px;">
          <h3>系统统计</h3>
          <el-row :gutter="20">
            <el-col :span="6">
              <el-statistic title="总用户数" :value="statistics.totalUsers" />
            </el-col>
            <el-col :span="6">
              <el-statistic title="在线用户" :value="statistics.onlineUsers" />
            </el-col>
            <el-col :span="6">
              <el-statistic title="系统角色" :value="statistics.totalRoles" />
            </el-col>
            <el-col :span="6">
              <el-statistic title="权限数量" :value="statistics.totalPermissions" />
            </el-col>
          </el-row>
        </div>
        
        <div class="recent-activities" style="margin-top: 30px;">
          <h3>最近活动</h3>
          <el-table :data="recentActivities" style="width: 100%">
            <el-table-column prop="time" label="时间" width="180" />
            <el-table-column prop="user" label="用户" width="120" />
            <el-table-column prop="action" label="操作" />
            <el-table-column prop="status" label="状态" width="100">
              <template #default="scope">
                <el-tag :type="scope.row.status === '成功' ? 'success' : 'danger'">
                  {{ scope.row.status }}
                </el-tag>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { Setting, UserFilled, Key, Monitor } from '@element-plus/icons-vue'

const statistics = reactive({
  totalUsers: 10,
  onlineUsers: 3,
  totalRoles: 3,
  totalPermissions: 8
})

const recentActivities = ref([
  {
    time: '2024-01-15 10:30:22',
    user: 'admin',
    action: '创建新用户账户',
    status: '成功'
  },
  {
    time: '2024-01-15 09:45:18',
    user: 'admin',
    action: '修改用户角色权限',
    status: '成功'
  },
  {
    time: '2024-01-15 09:12:45',
    user: 'moderator',
    action: '尝试访问管理员功能',
    status: '失败'
  },
  {
    time: '2024-01-15 08:55:33',
    user: 'admin',
    action: '系统配置更新',
    status: '成功'
  },
  {
    time: '2024-01-15 08:30:15',
    user: 'user',
    action: '用户登录系统',
    status: '成功'
  }
])
</script>

<style scoped>
.admin-panel {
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

.admin-content {
  padding: 10px 0;
}

.feature-card {
  height: 200px;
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

.feature-icon.admin {
  background-color: #f56c6c;
}

.feature-icon.warning {
  background-color: #e6a23c;
}

.feature-icon.success {
  background-color: #67c23a;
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

.stats-section h3,
.recent-activities h3 {
  color: #333;
  margin-bottom: 15px;
  font-weight: 500;
}

:deep(.el-statistic__number) {
  color: #409eff;
  font-weight: bold;
}
</style>