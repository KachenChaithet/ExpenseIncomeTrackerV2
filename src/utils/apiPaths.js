export const BASE_URL = 'http://localhost:5000/api'


export const API_PATHS = {
    DASHBOARD:{
        GET_DATA:'/dashboard/get'
    },
    INCOME:{
        ADD_INCOME:'/income/add',
        GET_INCOME:'/income/get',
        DELETE_INCOME:'/income',
        DOWNLOAD_INCOME:'/income/downloadexcal'
    },
    EXPENSE:{
        ADD_EXPENSE:'/expense/add',
        GET_EXPENSE:'/expense/get',
        DELETE_EXPENSE:'/expense',
        DOWNLOAD_EXPENSE:'/expense/downloadexcal'
    }
}