<template>
  <div :id="id" style="height: 500px"></div>
</template>

<script>
export default {
  name: "wioc-tinymce-editor",
  props: {
    componentParams: {},
    id: {
      type: String,
      default: function () {
        return (
          "vue-tinymce-" +
          +new Date() +
          ((Math.random() * 1000).toFixed(0) + "")
        );
      }
    },
    modelValue: {
      type: String,
      default: ""
    },
    disabled: {
      type: Boolean,
      default: false
    },
    refreshValue: {
      type: Boolean,
      default: false
    },
    plugins: {
      type: [String, Array],
      default: "code lists image media table"
    },
    toolbar: {
      type: [String, Array],
      default:
        " code | undo redo |formatselect | bold italic forecolor backcolor | alignleft aligncenter alignright alignjustify | bullist numlist outdent indent | lists image media table | removeformat"
    },
    height: {
      type: [Number, String],
      required: false,
      default: 360
    },
    width: {
      type: [Number, String],
      required: false,
      default: "100%"
    }
  },
  data() {
    return {
      hasChange: false,
      hasInit: false,
      init: {
        language_url: "/js/tinymce/langs/zh_CN.js", // 中文包路径
        language: "zh_CN", // 中文包名称
        skin_url: "/js/tinymce/skins/ui/oxide", // 默认白色
        height: this.height, // 设置高度
        width: this.width, // 设置宽度
        plugins: this.plugins,
        toolbar: this.toolbar,
        // plugins: 'print preview searchreplace autolink directionality visualblocks visualchars fullscreen image link media template code codesample table charmap hr pagebreak nonbreaking anchor insertdatetime advlist lists wordcount imagetools textpattern help paste emoticons autosave bdmap indent2em',
        // toolbar: 'code undo redo restoredraft | cut copy paste pastetext | forecolor backcolor bold italic underline strikethrough link anchor | alignleft aligncenter alignright alignjustify outdent indent | styleselect formatselect fontselect fontsizeselect | bullist numlist | blockquote subscript superscript removeformat | \
        // table image media charmap emoticons hr pagebreak insertdatetime print preview | fullscreen | bdmap indent2em',
        fontsize_formats: "12px 14px 16px 18px 24px 36px 48px 56px 72px",
        // FontSelect
        font_formats: `
                        微软雅黑=微软雅黑;
                        宋体=宋体;
                        黑体=黑体;
                        仿宋=仿宋;
                        楷体=楷体;
                        隶书=隶书;
                        幼圆=幼圆;
                        Andale Mono=andale mono,times;
                        Arial=arial, helvetica,
                        sans-serif;
                        Arial Black=arial black, avant garde;
                        Book Antiqua=book antiqua,palatino;
                        Comic Sans MS=comic sans ms,sans-serif;
                        Courier New=courier new,courier;
                        Georgia=georgia,palatino;
                        Helvetica=helvetica;
                        Impact=impact,chicago;
                        Symbol=symbol;
                        Tahoma=tahoma,arial,helvetica,sans-serif;
                        Terminal=terminal,monaco;
                        Times New Roman=times new roman,times;
                        Trebuchet MS=trebuchet ms,geneva;
                        Verdana=verdana,geneva;
                        Webdings=webdings;
                        Wingdings=wingdings,zapf dingbats`,
        // 此处为图片上传处理函数，用了base64的图片上传格式，具体可以参考文档
        link_list: [],
        image_list: [],
        image_class_list: [
          { title: "None", value: "" },
          { title: "Some class", value: "class-name" }
        ],
        //自定义文件选择器的回调内容
        file_picker_callback: function (callback, value, meta) {
          if (meta.filetype === "file") {
            callback("", {
              text: "My text"
            });
          }
          if (meta.filetype === "image") {
            callback("", {
              alt: "My alt text"
            });
          }
          if (meta.filetype === "media") {
            callback("movie.mp4", {
              source2: "alt.ogg",
              poster: ""
            });
          }
        },
        //为内容模板插件提供预置模板
        templates: [
          { title: "模板1", description: "介绍文字1", content: "模板内容" },
          {
            title: "模板2",
            description: "介绍文字2",
            content:
              '<div class="mceTmpl"><span class="cdate">CDATE</span>，<span class="mdate">MDATE</span>，我的内容</div>'
          }
        ],
        //
        template_cdate_format: "[CDATE: %m/%d/%Y : %H:%M:%S]",
        template_mdate_format: "[MDATE: %m/%d/%Y : %H:%M:%S]",
        image_caption: true,
        branding: false,
        // menubar: false,
        importcss_append: true,
        paste_data_images: true, // 粘贴的同时能把内容里的图片自动上传，非常强力的功能
        paste_retain_style_properties: "all",
        paste_word_valid_elements: "*[*]", // word需要它
        paste_convert_word_fake_lists: false, // 插入word文档需要该属性
        paste_webkit_styles: "all",
        paste_merge_formats: true,
        nonbreaking_force_tab: false,
        paste_auto_cleanup_on_paste: false,
        // CONFIG: Font
        fontsize_formats: "10px 11px 12px 14px 16px 18px 20px 24px",
        style_formats: [
          {
            title: "首行缩进",
            block: "p",
            styles: { "text-indent": "2em" }
          },
          {
            title: "行高",
            items: [
              { title: "1", styles: { "line-height": "1" }, inline: "span" },
              {
                title: "1.5",
                styles: { "line-height": "1.5" },
                inline: "span"
              },
              { title: "2", styles: { "line-height": "2" }, inline: "span" },
              {
                title: "2.5",
                styles: { "line-height": "2.5" },
                inline: "span"
              },
              { title: "3", styles: { "line-height": "3" }, inline: "span" }
            ]
          }
        ],

        // Tab
        tabfocus_elements: ":prev,:next",
        object_resizing: true,

        // Image
        imagetools_toolbar:
          "rotateleft rotateright | flipv fliph | editimage imageoptions",
        // 此处为图片上传处理函数，用了base64的图片上传格式，具体可以参考文档
        images_upload_handler: (blobInfo, success, failure) => {
          var formData = new FormData();
          formData.append("file", blobInfo.blob());

          var xhr = new XMLHttpRequest();
          xhr.onreadystatechange = function () {
            if (xhr.readyState === 4 && xhr.status === 200) {
              success(JSON.parse(xhr.responseText).data.fileHttpUrl);
            }
          };
          xhr.open("POST", window.SITE_CONFIG["fileUploadUrl"]);
          xhr.setRequestHeader("token", sessionStorage.getItem("token"));
          xhr.send(formData);
        },
        images_upload_base_path: "https://", //图片上传基本路径
        images_upload_url: "", //图片上传路径
        init_instance_callback: (editor) => {
          if (this.modelValue) {
            editor.setContent(this.modelValue);
          }
          this.hasInit = true;
          editor.on("NodeChange Change KeyUp SetContent", () => {
            this.hasChange = true;
            this.$emit("update:modelValue", editor.getContent());
          });
        },
        setup(editor) {
          editor.on("FullscreenStateChanged", (e) => {
            _this.fullscreen = e.state;
          });
        }
      }
    };
  },
  mounted() {
    let vm = this;
    (async () => {
      await vm.fetchScript("/js/tinymce/tinymce.min.js");
      vm.init.selector = "#" + vm.id;
      tinymce.init(vm.init);
    })();
  },
  watch: {
    modelValue(val) {
      if (!this.hasChange && this.hasInit) {
        this.$nextTick(() => tinymce.get(this.id).setContent(val || ""));
      } else if (this.refreshValue) {
        this.$nextTick(() => tinymce.get(this.id).setContent(val || ""));
        this.refreshValue = false;
      }
    }
  },
  methods: {
    fetchScript: function (url) {
      return new Promise((resolve) => {
        loadjs(url, () => {
          resolve();
        });
      });
    }
  }
};
</script>
