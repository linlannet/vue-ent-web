import { useSiteStore } from '../../stores/site'
export  function encrypt(content){
    var siteInfo = useSiteStore().siteInfo
    var PublicKey = siteInfo.aesKey.toString()
    var encrypt = new JSEncrypt()
    encrypt.setPublicKey(PublicKey)
    return encrypt.encrypt(content)
}