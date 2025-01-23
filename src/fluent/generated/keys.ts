import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    cs0: {
                        table: 'sys_script_client'
                        id: '6d282973b59f4ce99c6fe333737ae763'
                    }
                    src_server_script_js: {
                        table: 'sys_module'
                        id: 'a7b255d7cd854234a0e31e686f027192'
                    }
                    br0: {
                        table: 'sys_script'
                        id: 'd5c295b3ae0f427ba56aee79f879b0ce'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: 'b611ace41d2449ff92f7c31ff56dd73f'
                    }
                }
            }
        }
    }
}
