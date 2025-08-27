
let jdkLoaded = function(resCall){
    loadjs.ready("platFormSDK",()=>{
        resCall && resCall()
    })
}
export function setTitle(title){
    document.title = title
    jdkLoaded(()=>{
        if(window.eshimin){
            if(eshimin.invoke){
                eshimin.invoke('setTitle',{
                    title: title,
                } ,function(){})
            }else if(eshimin.setTitle){
                eshimin.setTitle({
                    title: title,
                });
            }
        }
    })
}
export function getLocation(callback){
    jdkLoaded(()=>{
        if(window.eshimin){
            if(eshimin.invoke){
                eshimin.invoke('getLocation',null,function (res) {
                    callback && callback(res)
                })
            }else if(eshimin.getLocation){
                eshimin.getLocation({
                    onResponse: function (res) {
                        callback && callback(JSON.parse(res))
                    }
                })
            }
        }else{
            callback && callback(JSON.parse(localStorage.getItem("wechat-gps"))) 
        }
    })
}

export function getBarcode(){
    jdkLoaded(()=>{
        if(window.eshimin){
            eshimin.getBarcode({
                onResponse: function (res) {
                    location.href = JSON.parse(res).barcode
                }
            })
        }else{
            wx.miniProgram.navigateTo({url: '/pages/scan/index'})
        }
    })
}
//扫码
export function scanCode(eshimincall){
    jdkLoaded(()=>{
        if(eshimin.invoke){
            eshimin.invoke('scanCode',null,function(response){
                eshimincall && eshimincall(response.value)
            })
        }else if(window.eshimin){
            eshimin.getBarcode({
                onResponse: function (res) {
                    eshimincall && eshimincall(JSON.parse(res).value)
                }
            })
        }
    })
    
}

export function exitAccount(){
    jdkLoaded(()=>{
        if(window.eshimin){
            eshimin.accountResetLogin({
                onResponse: function (res) {
                }
            })
        }else{
            wx.miniProgram.navigateTo({url: '/pages/index/index?q=exit'})
        }
    })
}
export function closeWindow(){
    jdkLoaded(()=>{
        if(window.eshimin){
            if(eshimin.closeWindow){
                eshimin.closeWindow({
                    onResponse: function(res) {
                    }
                });
            }
        }
    })
}

export function share(params){
    jdkLoaded(()=>{
        if(window.eshimin && eshimin.share){
            eshimin.share(params)
        }else if(eshimin.invoke){
            eshimin.invoke('share',params)
        }
    })
}

export function startSpeech(params){
    jdkLoaded(()=>{
        if(window.eshimin && eshimin.startSpeech){
            eshimin.startSpeech(params)
        }else if(eshimin.invoke){
            eshimin.invoke('startSpeech',params)
        }
    })
}
export function stopSpeech(params){
    jdkLoaded(()=>{
        if(window.eshimin && eshimin.stopSpeech){
            eshimin.stopSpeech(params)
        }else if(eshimin.invoke){
            eshimin.invoke('stopSpeech',params)
        }
    })
}

