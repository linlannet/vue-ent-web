import request from '../http'

const getAppIndexInfo = function (query) {
  return request({
    url: '/api/app/gateway/V2/appIndexInfo?' + query,
    method: 'get'
  })
}

// 用户登录
export default {
  applogin: function (params) {
    return request({
      url: '/api/app/member/V2/applogin',
      method: 'post',
      data: params
    })
  },
  // 一网通办统一登录接口
  ssbLogin: function (params) {
    return request({
      url: '/api/app/member/V2/ssblogin',
      method: 'post',
      data: params
    })
  },
  ssologin: function (params) {
    const url = '/api/app/member/V2/ssologin'
    return request({
      url: url,
      method: 'post',
      data: params
    })
  },
  unilogin: function (params) {
    const url = '/api/app/gateway/V2/unilogin'
    return request({
      url: url,
      method: 'post',
      data: params
    })
  },
  userRealNameIdentity: function (params) {
    return request({
      url: '/api/app/member/V2/userRealNameIdentity',
      method: 'post',
      data: params
    })
  },

  // 获取用户基本信息
  getUserInfo: function () {
    const url = '/api/app/member/V2/appUserInfo'
    return request({
      url: url,
      method: 'get'
    })
  },
  // 获取用户个人相关信息
  getTxUserToken: function () {
    return request({
      url: '/api/app/member/xuhui/V1/getTxUserToken',
      method: 'get'
    })
  },
  /*params 包括type,actionType
   * type: 数据返回对象的类型
   * 1：基本对象
   * 2：基本对象和实名对象
   * 3：基本对象、实名对象和权限对象
   * actionType：数据格式和加解密要求
   * 1：完整身份证，手机
   * 2：脱敏身份证，完整手机
   * 3：脱敏身份证，脱敏手机号
   * 其他：不返回身份证，返回脱敏手机号
   */
  getUserBaseInfo: function (type, actionType) {
    const url = `/api/app/member/V2/userBaseInfo?type=${type}&actionType=${actionType}`
    return request({
      url: url,
      method: 'get'
    })
  },

  // 获取用户权限分组
  getUserPower: function (groupId) {
    let url = '/api/app/member/V2/appUserPower'
    if (groupId) {
      url += '?groupId=' + groupId
    }
    return request({
      url: url,
      method: 'get'
    })
  },
  // 获取用户岗位
  getUserPosition: function (groupId) {
    let url = '/api/app/member/V2/appUserPosition?type=1'
    if (groupId) {
      url += '&groupId=' + groupId
    }
    return request({
      url: url,
      method: 'get'
    })
  },
  // 获取用户个人相关信息
  getMyStatInfo: function (params) {
    return request({
      url: '/api/app/member/V2/myStatInfo',
      method: 'get',
      params: params
    })
  },

  /*  获取用户页面配置
   *   type: 0：默认为端；
   *       1：端方式
   *       2：地域方式
   *   actionType：
   *   smy：40市民云；zwwechat：41政务微信；wechat：42微信；alipay：43支付宝，当type为1时，当前为端的属性
   *   310000：上海，当type为2时，具体当行政区划ID
   *   groupId：切换到的目标分组ID
   */
  getAppIndexInfo: function () {
    const tempObjs = {
      '0': 'groupId',
      '1': 'acountId',
      '2': 'areaId'
    }
    if (arguments.length >= 2) {
      const param1 = arguments[0]
      let query = 'type=' + param1 + '&' + tempObjs[param1] + '=' + arguments[1]
      //岗位
      if (arguments[2]) {
        query += '&positionId=' + arguments[2]
      }
      // powareaId
      if (arguments[3]) {
        query += '&areaId=' + arguments[3]
      }
      // 机构
      if (arguments[4]) {
        query += '&organId=' + arguments[4]
      }
      query += '&menuType=APP'
      return getAppIndexInfo(query)
    }
  },
  // 我的社区列表
  myEntList: function () {
    return request({
      url: '/api/app/member/V2/myEntList',
      method: 'get',
      params: {
        type: 11,
        status: 1
      }
    })
  }
}
