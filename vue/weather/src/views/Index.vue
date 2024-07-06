<template>
    <div class="container">
        <div class="nav">
            <div class="time">{{ now }}</div>
            <div class="city">切换城市</div>
        </div>
        <div class="city-info">
            <p class="city">{{ state.city }}</p>
            <p class="weather">{{state.today.weather}}</p>
            <h2 class="temp">
                <em>{{ state.today.temperature}}</em>℃
            </h2>
            <div class="detail">
                <span>风力{{state.today.windPower}}级</span>|
                <span>风向：{{state.today.windDirection}}风</span>|
                <span>空气湿度：{{state.today.humidity}}%</span>
            </div>
        </div>
        <van-button type="primary">主要按钮</van-button>
    </div>
    
</template>

<script setup>
    import {reactive, ref} from 'vue'

    let now = ref('00:00:00')
    
    const state = reactive({
        city: '',
        today:{

        }
    })

    setInterval(() => {
        now.value = new Date().toLocaleTimeString() //new Date().toLocaleTimeString() 需注意
    }, 1000)

    AMap.plugin('AMap.CitySearch', function () {
        var citySearch = new AMap.CitySearch()
        citySearch.getLocalCity(function (status, result) {
        if (status === 'complete' && result.info === 'OK') {
        // 查询成功，result即为当前所在城市信息
        // console.log(result);
            state.city = result.city;
            getWeather(result.city);
            
        }
        })
    })

    const getWeather = (city) =>{
        //加载天气查询插件
        AMap.plugin("AMap.Weather", function () {
        //创建天气查询实例
        var weather = new AMap.Weather();
        //执行实时天气信息查询
        weather.getLive(city, function (err, data) {
            console.log(err, data);
            state.today = data;
            //err 正确时返回 null
            //data 返回实时天气数据，返回数据见下表
        });
    })
    }

</script>

<style lang="css" scoped>
    .container{
        min-height: 100vh;
        background: #000;
        opacity: 0.7;
        color: #fff;        
    }
    .nav{
        display: flex;
        justify-content: space-between;
        padding: 20px;
    }
    .city-info{
        text-align: center;
    }
    p{
        margin-top: 10px;
    }
    .temp{
        font-size: 26px;
        margin : 10px 0;
    }
    .temp em{
        font-size: 34px;
    }
</style>