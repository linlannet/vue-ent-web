# front-ent-parent
## 介绍
企业框架前台工程组

## 分支说明
```

```

## 版本历史

### 版本号：1.1.2
- 更新日期：2025-08-27
- 更新内容：
1. 对已有资源进行调整，配合后端实现登录等功能
2. 对样式名称进行调整
3. 删除不用的图片资源
4. 完成admin和monitor目录功能
```
1.1.1    2025-08-27    web端前端资源和功能调整
1.1.0    2024-11-03    orderNum修改为priority
模板增加data.json测试
后台路径统一调整为/api开头

1.0.2    2024-10-20    AdminUser的方法优化调整，XML内返回对象调整
    前台路径调整为admin/的方式
    分页和列表模式的方法调整为V2版本
    
1.0.2    2024-10-07    结合system包资源整合和优化相关代码
1.0.1    2024-10-02    对vue内资源和路径进行调整，增加vben资源
1.0.0    2024-09-10    初始化版本

```


### 子包简介
1. front-ent-vue: 2.0, 基于VUE3的WEB端管理平台.
2. front-ent-work-vben: 2.0, 基于VBEN框架的VUE3的WEB端管理平台.
3. front-ent-mobile: 2.0, 基于uniapp的移动端应用.


## 技术路径
### 软件架构
```
node + vue3 + TS
```
### 安装教程
1. npm install --registry=https://registry.npmmirror.com
2. npm run dev

### 使用说明
1. 通过依赖使用
```

```
2. 直接拷贝打包后的jar包

## 参与贡献
1.  Fork 本仓库
2.  新建 Feat_1.0.0 分支
3.  提交代码
```
git config user.name linlaninfo
git config user.email linlanio@qq.com
git config --base --list
git config --list
```
4. 新建 Pull Request
5. 创建和提交tag
```
创建
git tag -a v1.0.0 -m "create new tag v1.0.0"
查看
git tag
提交
git push origin --tags
删除
git tag -d v1.0.0

```
6. 其他