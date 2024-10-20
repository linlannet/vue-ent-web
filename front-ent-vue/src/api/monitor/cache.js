import request from '@/utils/request'

// 查询缓存详细
export function getCache() {
  return request({
    url: '/api/monitor/cache',
    method: 'get'
  })
}
