<template>
  <section class="thirdPermissionAdd">
    <div v-loading="loading">
      <editTop :title="title" :btn-name="['重置', '提交']" @reset="reset" @submit="submit" :useCancel="true" :showReturn="showReturn"
        @cancel="cancel" :showBtn="aeType != 'view'"></editTop>
      <el-row :gutter="24">
        <el-col :span="12">
          <field-item-title fieldName="平台名称" IsRequired="true">
            <el-input placeholder="请输入" clearable v-model="formData.name" maxLength="30" show-word-limit
              :disabled="aeType == 'view'"></el-input>
          </field-item-title>
        </el-col>
        <el-col :span="12">
          <field-item-title fieldName="平台ID" IsRequired="true">
            <el-input placeholder="请输入" clearable v-model="formData.id" maxLength="20" show-word-limit
              :disabled="aeType != 'add'"></el-input>
          </field-item-title>
        </el-col>
        <el-col :span="12">
          <field-item-title fieldName="对接模式" IsRequired="true">
            <el-select v-model="formData.inoutMode" placeholder="请选择" :disabled="aeType == 'view'">
              <el-option v-for="item in inoutModeOption" :key="item.cddValue" :label="item.name" :value="item.cddValue">
              </el-option>
            </el-select>
          </field-item-title>
        </el-col>
        <el-col :span="12">
          <field-item-title fieldName="对接系统类型" IsRequired="true">
            <el-select v-model="formData.type" :disabled="aeType == 'view'">
              <el-option v-for="item in typeOption" :key="item.cddValue" :label="item.name" :value="item.cddValue">
              </el-option>
            </el-select>
          </field-item-title>
        </el-col>
        <el-col :span="12">
          <field-item-title fieldName="所属机构" IsRequired="false">
            <el-select v-model="formData.organId" filterable placeholder="请选择" remote
              :remote-method="getOrganNameOption" :disabled="aeType == 'view'">
              <el-option v-for="item in organNameOption" :key="item.organId" :label="item.organName"
                :value="item.organId">
              </el-option>
            </el-select>
          </field-item-title>
        </el-col>
        <el-col :span="12">
          <field-item-title fieldName="平台简称" IsRequired="false">
            <el-input placeholder="请输入" clearable v-model="formData.cname" maxLength="20" show-word-limit
              :disabled="aeType == 'view'"></el-input>
          </field-item-title>
        </el-col>
      </el-row>
      <el-row :gutter="24">
        <el-col :span="12">
          <field-item-title fieldName="clientId" IsRequired="true">
            <el-input placeholder="请输入" clearable v-model="formData.clientId" maxLength="50" show-word-limit
              :disabled="aeType == 'view'"></el-input>
          </field-item-title>
        </el-col>
        <el-col :span="12">
          <field-item-title fieldName="clientSecret" IsRequired="true">
            <div style="display: flex;">
              <el-input placeholder="请输入clientId自动生成并加密" clearable :disabled="isClientSecret"
                v-model="formData.clientSecret"></el-input>
              <el-button type="primary" @click="getClientSecret" :disabled="aeType == 'view'" plain
                color="#046BCA">密钥加密</el-button>
            </div>
          </field-item-title>
        </el-col>
      </el-row>
      <el-row :gutter="24" v-show="formData.inoutMode == '内部接入' || formData.inoutMode == '0'">
        <el-col :span="12">
          <field-item-title fieldName="公钥" IsRequired="false">
            <el-input type="textarea" :rows="5" maxlength="2000" show-word-limit placeholder="点击生成密钥对按钮生成公钥"
              v-model="formData.aesKey" :disabled="aeType == 'view'"></el-input>
          </field-item-title>
        </el-col>
        <el-col :span="12">
          <field-item-title fieldName="私钥" IsRequired="false">
            <el-input type="textarea" :rows="5" maxlength="2000" show-word-limit placeholder="点击生成密钥对按钮生成私钥"
              v-model="formData.aesIvKey" :disabled="aeType == 'view'"></el-input>
          </field-item-title>
        </el-col>
        <el-col :span="24" style="margin:-10px 0px 20px 0px;">
          <el-button v-if="aeType == 'add'" type="primary" @click="getKey('add')" :disabled="aeType == 'view'"
            plain color="#046BCA">生成密钥对
          </el-button>
          <el-button v-if="aeType == 'edit'" type="primary" @click="getKey('edit')" :disabled="aeType == 'view'"
            plain color="#046BCA">
            重新生成密钥对</el-button>
        </el-col>
        <el-col :span="12">
          <field-item-title fieldName="对接服务器IP地址" IsRequired="false">
            <div style="display: flex;">
              <el-input placeholder="请输入" clearable v-model="formData.serverIp" maxLength="100" show-word-limit
                :disabled="aeType == 'view'"></el-input>
              <!-- <el-button  type="primary">密钥加密</el-button> -->
            </div>
          </field-item-title>
        </el-col>
        <el-col :span="12">
          <field-item-title fieldName="服务器URL" IsRequired="false">
            <el-input placeholder="请输入" clearable v-model="formData.serverUrl" maxLength="100" show-word-limit
              :disabled="aeType == 'view'"></el-input>
          </field-item-title>
        </el-col>
        <el-col :span="12">
          <field-item-title fieldName="开启加解密" IsRequired="true">
            <el-radio-group v-model="formData.isAdmin" :disabled="aeType == 'view'">
              <el-radio :value="true">是</el-radio>
              <el-radio :value="false">否</el-radio>
            </el-radio-group>
          </field-item-title>
        </el-col>
      </el-row>

      <el-row :gutter="24" v-show="formData.inoutMode == '外部接入' || formData.inoutMode == '11'">
        <el-col :span="12">
          <field-item-title fieldName="对接服务器IP地址" IsRequired="false">
            <el-input placeholder="请输入" clearable v-model="formData.serverIp" maxLength="100" show-word-limit
              :disabled="aeType == 'view'"></el-input>
          </field-item-title>
        </el-col>
        <el-col :span="12">
          <field-item-title fieldName="服务器URL" IsRequired="false">
            <el-input placeholder="请输入" clearable v-model="formData.serverUrl" maxLength="100" show-word-limit
              :disabled="aeType == 'view'"></el-input>
          </field-item-title>
        </el-col>
        <el-col :span="12">
          <field-item-title fieldName="开启白名单校验" IsRequired="true">
            <el-radio-group v-model="formData.isSingle" :disabled="aeType == 'view'">
              <el-radio :value="true">是</el-radio>
              <el-radio :value="false">否</el-radio>
            </el-radio-group>
          </field-item-title>
        </el-col>
        <el-col :span="12">
          <field-item-title fieldName="白名单配置" IsRequired="false">
            <el-input placeholder="请输入" clearable v-model="formData.serverConf1" maxLength="50" show-word-limit
              :disabled="aeType == 'view'"></el-input>
          </field-item-title>
        </el-col>
        <el-col :span="12">
          <field-item-title fieldName="当前配置次数" IsRequired="true">
            <el-input-number placeholder="请输入" :disabled="aeType == 'view'" clearable v-model="formData.currCount"
              controls-position="right" :min="0" :max="99999999" style="width: 100%;"></el-input-number>
          </field-item-title>
        </el-col>
        <el-col :span="12">
          <field-item-title fieldName="每次限制调用次数" IsRequired="true">
            <el-input-number placeholder="请输入" :disabled="aeType == 'view'" clearable v-model="formData.confLimit"
              controls-position="right" :min="0" :max="99999999" style="width: 100%;"></el-input-number>
          </field-item-title>
        </el-col>
        <el-col :span="12">
          <field-item-title fieldName="开启加解密" IsRequired="true">
            <el-radio-group v-model="formData.isAdmin" :disabled="aeType == 'view'">
              <el-radio :value="true">是</el-radio>
              <el-radio :value="false">否</el-radio>
            </el-radio-group>
          </field-item-title>
        </el-col>
        <el-col :span="12">
          <field-item-title fieldName="生成密钥对" IsRequired="false">
            <el-button v-if="aeType == 'add'" type="primary" @click="getKey('add')" :disabled="aeType == 'view'" plain color="#046BCA">生成密钥对
            </el-button>
            <el-button v-if="aeType == 'edit'" type="primary" @click="getKey('edit')" :disabled="aeType == 'view'" plain color="#046BCA">
              重新生成密钥对</el-button>
            <el-popover placement="right" width="450" height="250" trigger="click">
              <div class="popover-seeClientSecret">
                <el-row :gutter="24">
                  <el-col :span="24">
                    <div class="col-input">
                      <div class="title">公钥</div>
                      <el-input type="textarea" :rows="3" maxlength="2000" placeholder="摘要"
                        v-model="formData.aesKey" :disabled="aeType == 'view'"></el-input>
                    </div>
                  </el-col>
                  <el-col :span="24">
                    <div class="col-input">
                      <div class="title">私钥</div>
                      <el-input type="textarea" :rows="3" maxlength="2000" placeholder="摘要"
                        v-model="formData.aesIvKey" :disabled="aeType == 'view'"></el-input>
                    </div>
                  </el-col>
                </el-row>
              </div>
              <template #reference>
                <el-button style="margin-left: 15px;" type="primary"
                  :disabled="seeClientSecret || aeType == 'view'" plain color="#046BCA">查看密钥对</el-button>
              </template>
            </el-popover>
          </field-item-title>
        </el-col>
      </el-row>
      <el-row :gutter="24">
        <el-col :span="12">
          <field-item-title fieldName="禁用" IsRequired="true">
            <el-radio-group v-model="formData.isDisabled" :disabled="aeType == 'view'">
              <el-radio :value="true">是</el-radio>
              <el-radio :value="false">否</el-radio>
            </el-radio-group>
          </field-item-title>
        </el-col>
        <el-col :span="12">
          <field-item-title fieldName="对接系统状态" IsRequired="false">
            <el-radio-group v-model="formData.status" :disabled="aeType == 'view'">
              <el-radio v-for="(item, index) in statusOption" :key="index" :value="item.value">{{ item.label
                }}</el-radio>
            </el-radio-group>
          </field-item-title>
        </el-col>
      </el-row>
      <el-row :gutter="24">
        <el-col :span="12" v-show="formData.inoutMode == '外部接入' || formData.inoutMode == '11'">
          <field-item-title fieldName="生成密钥对" IsRequired="false">
            <el-popover placement="right" width="400" trigger="click">
              <div class="popover-div">
                <div class="title">姓名是否脱敏</div>
                <el-radio-group v-model="formData.idName" :disabled="aeType == 'view'">
                  <el-radio :value="1">是</el-radio>
                  <el-radio :value="0">否</el-radio>
                </el-radio-group>
              </div>
              <div class="popover-div">
                <div class="title">身份证是否脱敏</div>
                <el-radio-group v-model="formData.idNum" :disabled="aeType == 'view'">
                  <el-radio :value="1">是</el-radio>
                  <el-radio :value="0">否</el-radio>
                </el-radio-group>
              </div>
              <div class="popover-div">
                <div class="title">手机号是否脱敏</div>
                <el-radio-group v-model="formData.mobile" :disabled="aeType == 'view'">
                  <el-radio :value="1">是</el-radio>
                  <el-radio :value="0">否</el-radio>
                </el-radio-group>
              </div>
              <div class="popover-div">
                <div class="title">信用编码是否脱敏</div>
                <el-radio-group v-model="formData.unionCode" :disabled="aeType == 'view'">
                  <el-radio :value="1">是</el-radio>
                  <el-radio :value="0">否</el-radio>
                </el-radio-group>
              </div>
              <template #reference>
                <el-button plain color="#046BCA">脱敏配置</el-button>
              </template>
            </el-popover>
          </field-item-title>
        </el-col>
      </el-row>
    </div>
  </section>
</template>
<script>
import API from '@/modules/front-base/api/index'
import REQ from '@/api/req'
import editTop from '../../../components/block/editTop.vue'
import fieldItemTitle from '../../../components/migration/form/field-item-title.vue'
export default {
  name: "thirdPermissionAdd",
  components: { editTop, fieldItemTitle },
  props: {
    dialogVisible: {
      type: Boolean,
      default: false,
    },
    dataInfoF: {
      type: Object,
      default: () => {
        return {};
      },
    }, //父节点类型与id，用于新增修改上级信息回显。
    dataInfo: {
      type: String,
      default: "",
    },
    aeType: {
      type: String,
      default: "edit",
    },
  },
  data() {
    return {
      formData: {
        inoutMode: '',
        organId: '',
        type: '',
        cname: '',
        name: '',
        clientId: '',
        clientSecret: '',
        aesKey: '',
        aesIvKey: '',
        serverIp: '',
        serverUrl: '',
        isAdmin: true,

        isSingle: true,
        serverConf1: '',
        currCount: 0,
        confLimit: 0,
        isDisabled: true,
        status: 1,
        description: '',//用于拼接脱敏配置
        idName: 0,
        idNum: 0,
        mobile: 0,
        unionCode: 0,
      },
      organNameShow: false,//判断是否修改值
      editTitle: "",
      inoutModeOption: [],
      typeOption: [],
      statusOption: [{ label: "正常", value: 1 }, { label: "停用", value: 0 }],
      loading: false,
      organNameOption: [],
      seeClientSecret: true,
      isClientSecret: true,
      title: '新增',
      showReturn:true,//是否有返回按钮
    };
  },
  created() {
    this.init()
  },
  computed: {
    isVisible: {
      set(val) {
        this.$emit("update:dialogVisible", val);
      },
      get() {
        return this.dialogVisible;
      },
    },
  },
  methods: {
    init() {
      this.formData = {
        inoutMode: '',
        organId: '',
        type: '',
        cname: '',
        name: '',
        clientId: '',
        clientSecret: '',
        aesKey: '',
        aesIvKey: '',
        serverIp: '',
        serverUrl: '',
        isAdmin: true,

        isSingle: true,
        serverConf1: '',
        currCount: 0,
        confLimit: 0,
        isDisabled: true,
        status: 1,
        description: '',//用于拼接脱敏配置
        idName: 0,
        idNum: 0,
        mobile: 0,
        unionCode: 0,
      }
      this.showReturn = true
      this.getOrganNameOption('')
      this.getInoutMode()
      this.getType()
      if (this.aeType != 'add') {
        this.getFormData();
      }
      if (this.aeType == 'add') {
        this.title = '新增'
      } else if (this.aeType == 'edit') {
        this.title = '修改'
      } else if (this.aeType == 'view') {
        this.title = '查看'
      }
      if (this.$route.name == 'sys-third-permission-operate') {
        //平台账户配置，单页面处理
        this.title = this.$route.query.operateName || '平台账户配置'
        this.showReturn = false
        if (this.$route.query.platFormId) {
          //this.aeType = 'edit'
          this.getFormData();
        } else {
          //this.aeType = 'add'
        }
      }
    },
    getOrganNameOption(key) {
      let params = {
        q: key,
        delflag: "0",
        page: 1,
        limit: 10,
      };
      let url = '/api/system/organ/list'
      REQ.getUrlEntry(params, url).then(res => {
        if (res.code == 0) {
          this.organNameOption = res.data.list || [];
          this.formData.organId = this.organNameOption[0].organId
        }
      });
    },
    getInoutMode() {
      let params = {}
      let url = '/api/system/dictionary/type/PLATACCOUNT_INPUT_MODE'
      REQ.getUrlEntry(params, url).then(res => {
        if (res.code == 0) {
          this.inoutModeOption = res.data;
          if (this.formData.inoutMode == '' || this.formData.inoutMode == null) {
            this.formData.inoutMode = this.inoutModeOption[0].cddValue
          }
        }
      });
    },
    getType() {
      let params = {}
      let url = '/api/system/dictionary/type/PLATACCOUNT_TYPE'
      REQ.getUrlEntry(params, url).then(res => {
        if (res.code == 0) {
          this.typeOption = res.data;
          if (this.formData.type == '' || this.formData.type == null) {
            this.formData.type = this.typeOption[0].cddValue
          }
        }
      });
    },

    //获取回显
    getFormData() {
      let params = {};
      let url = '/api/system/plat/account/' + this.dataInfo
      if (this.$route.name == 'sys-third-permission-operate') {
        //平台账户配置，单页面处理
        if (this.$route.query.platFormId) {
          url = '/api/system/plat/account/' + this.$route.query.platFormId
        }
      }
      this.loading = true;
      REQ.getUrlEntry(params, url).then((res) => {
        if (res.code == 0) {
          this.formData = res.data;
          if (this.formData.description && this.formData.description != '') {
            this.formData.idName = JSON.parse(this.formData.description).idName
            this.formData.idNum = JSON.parse(this.formData.description).idNum
            this.formData.mobile = JSON.parse(this.formData.description).mobile
            this.formData.unionCode = JSON.parse(this.formData.description).unionCode
          } else {
            this.formData.idName = 0
            this.formData.idNum = 0
            this.formData.mobile = 0
            this.formData.unionCode = 0
          }
          this.seeClientSecret = false
          this.formData.inoutMode = this.getDataShow(this.formData.inoutMode, this.inoutModeOption)
          this.formData.type = this.getDataShow(this.formData.type, this.typeOption)
        } else {
          this.$message.error(res.msg);
        }
        this.loading = false;
      }).catch(err => {
        this.loading = false
        this.$message.error(err)
      })
    },
    validateFrom() {
      if (!this.formData.name) {
        this.$message({ message: "请输入平台名称", type: "warning" });
        return false;
      }
      if (!this.formData.id) {
        this.$message({ message: "请输入平台ID", type: "warning" });
        return false;
      }
      if (!this.formData.inoutMode) {
        this.$message({ message: "请选择对接模式", type: "warning" });
        return false;
      }
      if (!this.formData.type) {
        this.$message({ message: "请选择对接系统类型", type: "warning" });
        return false;
      }
      if (!this.formData.clientId) {
        this.$message({ message: "请输入clientId", type: "warning" });
        return false;
      }
      if (!this.formData.clientSecret) {
        this.$message({ message: "请点击密钥加密按钮生成cliensecret(客户密钥)", type: "warning" });
        return false;
      }

      if (this.formData.inoutMode == '外部接入' || this.formData.inoutMode == '11') {
        if (!this.formData.currCount && this.formData.currCount != 0) {
          this.$message({ message: "请输入当前配置次数", type: "warning" });
          return false;
        }
        if (!this.formData.confLimit && this.formData.confLimit != 0) {
          this.$message({ message: "请输入每次限制调用次数", type: "warning" });
          return false;
        }
      }
      return true;
    },
    getClientSecret() {//生成平台密钥
      if (!(this.formData.clientId)) {
        this.$message.warning("请先填写clientId");
      } else {
        let params = {
          clientId: this.formData.clientId
        };
        let url = '/api/system/plat/account/getClientSecret'
        REQ.getUrlEntry(params, url).then((res) => {
          if (res.code == 0) {
            this.formData.clientSecret = res.data.clientSecret
          }
        });
      }
    },
    getKey(val) {//生成更新密钥
      let params = {}
      let url = '/api/system/plat/account/getKeyPariy'
      REQ.getUrlEntry(params, url).then((res) => {
        if (res.code == 0) {
          this.seeClientSecret = false
          this.formData.aesKey = res.data.aesKey
          this.formData.aesIvKey = res.data.aesIvKey
        }
      });
    },
    //提交
    submit() {
      if (!this.validateFrom()) {
        return false;
      }
      this.getValueShow(this.formData.organId, this.organNameOption)
      let description = {
        idName: this.formData.idName || 0,
        idNum: this.formData.idNum || 0,
        mobile: this.formData.mobile || 0,
        unionCode: this.formData.unionCode || 0,
      }
      this.formData.description = JSON.stringify(description)
      let newJson = JSON.parse(JSON.stringify(this.formData));
      let params = {
        appId: 'PA-WIOC',//先默认给一个
        ...newJson,
      };
      let url = '/api/system/plat/account/save'
      if (this.aeType == 'edit') {
        params.id = this.dataInfo
        url = '/api/system/plat/account/update'
      }
      this.loading = true
      REQ.postUrlOp(params, url).then(res => {
        this.loading = false;
        if (res.code == 0) {
          this.$message.success('提交成功')
          this.success();
        } else {
          this.$message.error(res.msg);
        }
      });
    },
    //重置
    reset(){
      this.formData = {
        inoutMode: '',
        organId: '',
        type: '',
        cname: '',
        name: '',
        clientId: '',
        clientSecret: '',
        aesKey: '',
        aesIvKey: '',
        serverIp: '',
        serverUrl: '',
        isAdmin: true,

        isSingle: true,
        serverConf1: '',
        currCount: 0,
        confLimit: 0,
        isDisabled: true,
        status: 1,
        description: '',//用于拼接脱敏配置
        idName: 0,
        idNum: 0,
        mobile: 0,
        unionCode: 0,
      }
      this.getOrganNameOption('')
      this.getInoutMode()
      this.getType()
    },
    //取消
    cancel() {
      this.$emit("editCancel", false);
    },
    //成功
    success() {
      if (this.$route.name == 'sys-third-permission-operate') {
        //平台账户配置，单页面处理
        if (this.$route.query.platFormId) {
          this.getFormData();
        } else {
          this.init()
        }
      }
      this.$emit("editSuccess", false);
    },
    //类型转换
    getDataShow(val, list) {
      for (let i = 0; i < list.length; i++) {
        if (val == list[i].cddValue) {
          return list[i].cddValue;
        }
      }
    },
    getValueShow(val, list) {
      for (let i = 0; i < list.length; i++) {
        if (val == list[i].name || val == list[i].organId) {
          this.formData.organName = list[i].organName
          this.formData.organId = list[i].organId
        }
      }
    },
  }
};
</script>
<style lang="less" scoped>
.popover-div {
  display: flex;
  align-items: center;
  justify-items: center;
  height: 30px;

  .title {
    min-width: 150px;
    text-align: right;
    padding-right: 10px;
  }
}

.popover-seeClientSecret {
  // display: flex;
  // align-items: center;
  // justify-items: center;
  // height: 250px;

  .col-input {
    margin-bottom: 24px;
    width: 100%;
    display: flex;

    .title {
      color: #333333;
      font-weight: 600;
      min-width: 60px;
      font-size: 14px;
      line-height: 14px;
      margin-bottom: 16px;

      .must {
        color: #f43849;
      }
    }
  }
}

.thirdPermissionAdd {
  .footer-btn {
    text-align: center;
  }
}
</style>
