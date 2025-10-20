var VCAP_LOCAL = {
    "conversation": [
        {
            "credentials": {
                "url": "https://gateway.watsonplatform.net/assistant/api",
                "username": "1922758a-409d-49ae-8497-2329f8b3642c",
                "password": "LbjySxBws4bR"
            },
            "syslog_drain_url": null,
            "volume_mounts": [],
            "label": "conversation",
            "provider": null,
            "plan": "free",
            "name": "Conversation-usuarios",
            "tags": [
                "eu_access",
                "ibm_created",
                "ibm_dedicated_public",
                "lite",
                "watson"
            ]
        },
        {
            "name": "Conversation-cliente",
            "instance_name": "Conversation-cliente",
            "binding_name": null,
            "credentials": {
                "apikey": "TcVWjyo2-0O1IQ4qxI_o5aDMsOdOWKUu9eGcbexXMPT6",
                "iam_apikey_description": "Auto generated apikey during resource-bind operation for Instance - crn:v1:bluemix:public:conversation:us-south:a/ddf7f98d1b805f5b8eec313e9244a23e:a6756fb8-1fbf-4a12-bec9-b5ef08421d3e::",
                "iam_apikey_name": "auto-generated-apikey-71d94974-b88c-418a-81bd-922760102720",
                "iam_role_crn": "crn:v1:bluemix:public:iam::::serviceRole:Manager",
                "iam_serviceid_crn": "crn:v1:bluemix:public:iam-identity::a/ddf7f98d1b805f5b8eec313e9244a23e::serviceid:ServiceId-82b16ef8-e3ba-4df1-92ce-e6d52c0f97c5",
                "url": "https://gateway.watsonplatform.net/assistant/api"
            },
            "syslog_drain_url": null,
            "volume_mounts": [],
            "label": "conversation",
            "provider": null,
            "plan": "free",
            "tags": [
                "eu_access",
                "ibm_created",
                "ibm_dedicated_public",
                "lite",
                "watson",
                "ibmcloud-alias"
            ]
        }
    ],
    "cloudantNoSQLDB": [
        {
            "name": "Cloudant-cliente",
            "instance_name": "Cloudant-cliente",
            "binding_name": null,
            "credentials": {
                "apikey": "5Lap2Li2XpnaHtQ-ujUJ2urXL-TUX0cy1Y6nsgc0zO8i",
                "host": "ab9ebe59-b8f1-4e17-9a46-e96f8d7b03e7-bluemix.cloudantnosqldb.appdomain.cloud",
                "iam_apikey_description": "Auto generated apikey during resource-bind operation for Instance - crn:v1:bluemix:public:cloudantnosqldb:us-south:a/ddf7f98d1b805f5b8eec313e9244a23e:2e95e71e-72f6-4c2b-aeaf-a74bb2209460::",
                "iam_apikey_name": "auto-generated-apikey-1b1d716d-da9c-442e-94b5-23452f4bd241",
                "iam_role_crn": "crn:v1:bluemix:public:iam::::serviceRole:Manager",
                "iam_serviceid_crn": "crn:v1:bluemix:public:iam-identity::a/ddf7f98d1b805f5b8eec313e9244a23e::serviceid:ServiceId-e3021dbd-b4e4-4540-a335-a77e3f5ec085",
                "password": "573e1116b0749fd68375ae4753807ba99bcee05209370d05a2271ceee2644b70",
                "port": 443,
                "url": "https://ab9ebe59-b8f1-4e17-9a46-e96f8d7b03e7-bluemix:573e1116b0749fd68375ae4753807ba99bcee05209370d05a2271ceee2644b70@ab9ebe59-b8f1-4e17-9a46-e96f8d7b03e7-bluemix.cloudantnosqldb.appdomain.cloud",
                "username": "ab9ebe59-b8f1-4e17-9a46-e96f8d7b03e7-bluemix"
            },
            "syslog_drain_url": null,
            "volume_mounts": [],
            "label": "cloudantNoSQLDB",
            "provider": null,
            "plan": "Standard",
            "tags": [
                "data_management",
                "ibm_created",
                "lite",
                "ibm_dedicated_public",
                "ibmcloud-alias"
            ]
        },
        {
            "name": "Cloudant-development",
            "instance_name": "Cloudant-development",
            "binding_name": null,
            "credentials": {
                "apikey": "1oR2bS9BYbqu1_SPx1nZ56YDQuiFjLSpOTDRDFgOg8D6",
                "host": "c586b018-3005-4601-aed4-715012aecd13-bluemix.cloudant.com",
                "iam_apikey_description": "Auto generated apikey during resource-bind operation for Instance - crn:v1:bluemix:public:cloudantnosqldb:us-south:a/ddf7f98d1b805f5b8eec313e9244a23e:3f35fe49-19a1-4381-86d8-00dbfce415a9::",
                "iam_apikey_name": "auto-generated-apikey-360f0f88-7128-45e2-8353-14f6ce1eedd0",
                "iam_role_crn": "crn:v1:bluemix:public:iam::::serviceRole:Manager",
                "iam_serviceid_crn": "crn:v1:bluemix:public:iam-identity::a/ddf7f98d1b805f5b8eec313e9244a23e::serviceid:ServiceId-e8e94e43-5a60-40f4-997f-540e79421553",
                "password": "9550cac71680283951e8e980cc35438f828df1a2da231087feda4c736728eacb",
                "port": 443,
                "url": "https://c586b018-3005-4601-aed4-715012aecd13-bluemix:9550cac71680283951e8e980cc35438f828df1a2da231087feda4c736728eacb@c586b018-3005-4601-aed4-715012aecd13-bluemix.cloudant.com",
                "username": "c586b018-3005-4601-aed4-715012aecd13-bluemix"
            },
            "syslog_drain_url": null,
            "volume_mounts": [],
            "label": "cloudantNoSQLDB",
            "provider": null,
            "plan": "Lite",
            "tags": [
                "data_management",
                "ibm_created",
                "lite",
                "ibm_dedicated_public",
                "ibmcloud-alias"
            ]
        }
    ]
};

module.exports = VCAP_LOCAL;