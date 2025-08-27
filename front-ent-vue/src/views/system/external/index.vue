<template>
    <iframe class="externalIndex" :src="ifrUrl" frame-border="0"></iframe>
</template>

<script>
    export default {
        name: "externalIndex",
        data () {
            return {
                ifrUrl:''
            }
        },
        created(){
            this.getLink()
        },
        activated(){
            this.getLink()
        },
        watch:{
            '$route'(to, from) {
                if(to.query && to.query.link)
				    this.getLink()
			}
        },
        methods:{
            getLink(){
                let link = this.$route.query.link
                if(link.indexOf('?') < 0){
                    link += '?1=1'
                }
                this.ifrUrl = this.$route.query.link
            }
        }

    }

</script>

<style type="scss">
  .externalIndex{
      border: 0;
      width:100%;
      height: 100%;
  }
</style>
