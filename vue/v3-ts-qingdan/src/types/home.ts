// RouteRecordRaw 由 vue-router 提供的
// 自定义类型约束
// pinia 用到的状态都加类型约束，数据是核心
// type 声明类型

export type HomeTypeItem = {
    type: string;
}

export type ConsumptionStateItem = {
    userId: string;
    title: string;
    price: number;
    remarks: string;
    time: number;
    type: string;
}