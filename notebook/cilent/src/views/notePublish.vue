<template>
    <div class="note-publish">
        <div class="editor">       
            <QuillEditor 
            theme="snow" 
            v-model:content="state.content"
            placeholder="请输入"
            contentType="html"
            />      
        </div>
        <div class="note-wrap">
            <div class="note-cell">
                <van-field v-model="state.title" label="标题" placeholder="请输入用户名" />
            </div>
            <div class="note-cell">
                <van-field label="图片上传">
                <template #input>
                <van-uploader 
                v-model="state.img"
                :after-read="afterRead" 
                :max-count="1"
                />
                </template></van-field>
            </div>
            <div class="note-cell">
                
                <!-- <div class="sort">
                    <span>分类</span>
                    <span>美食<van-icon name="arrow" /> </span>
                </div> -->
                <div class="sort">
                    <van-field
                    v-model="fieldValue"
                    is-link
                    readonly
                    label="分类"
                    placeholder="选择分类"
                    @click="showPicker = true"
                    />
                    <van-popup v-model:show="showPicker" round position="bottom">
                    <van-picker
                        :columns="columns"
                        @cancel="showPicker = false"
                        @confirm="onConfirm"
                    />
                    </van-popup>
                </div>
            </div>

            <div class="btn">
                <van-button type="primary" block @click="publish">发布笔记</van-button>
            </div>
        </div>
    </div>
</template>

<script setup>
import { QuillEditor } from '@vueup/vue-quill'
import '@vueup/vue-quill/dist/vue-quill.snow.css';
import { reactive,ref } from 'vue';
import axios from '@/api';

const columns = [
      { text: '美食', value: 'Meishi' },
      { text: '旅行', value: 'Lvxing' },
      { text: '恋爱', value: 'Lianai' },
      { text: '学习', value: 'Xuexi' },
      { text: '吵架', value: 'Chaojia' },
    ];

const state = reactive({
    content: '',
    title: '',
    img:[],
    note_type:'美食'

})

const afterRead = (file) => {
      // 此时可以自行将文件上传至服务器
      console.log('图片读取到了');
      console.log(file);
    };

    const fieldValue = ref('');
    const showPicker = ref(false);

    const onConfirm = ({ selectedOptions }) => {
      showPicker.value = false;
      fieldValue.value = selectedOptions[0].text;
      state.note_type = selectedOptions[0].text;
    };

    const publish = async() =>{
        const res = await axios.post('./note-publish',{
            title: state.title,
            note_content: state.content,
            head_img: state.img.length ? state.img[0].content : '',
            note_type: state.note_type,
        })
    }

</script>

<style lang="less" scoped>
.note-publish{
    min-height: 100vh;
    :deep(.ql-container){
        height: 200px;
    }
    .note-cell{
        border-bottom: 1px solid #d1d5db;
        .sort{
            display: flex;
            justify-content: space-between;
            line-height: 3;
            padding: 0px 0px;
            color:#323233
        }
    }
    .btn{
        width: 80%;
        margin: 0 auto;
        margin-top: 2rem;
    }
}
</style>