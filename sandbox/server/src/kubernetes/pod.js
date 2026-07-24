import { k8sCoreV1Api } from "./config.js"

export const createPod = async (sandboxId) => {
  
    const podManifest = {
        metadata: {
            name: `sandbox-pod-${sandboxId}`,
            labels: {
                app: 'sandbox',
                sandboxId: sandboxId
            }
       
        },
        spec: {
            volumes:[
                {
                    name: 'workspace-volume',
                    emptyDir: {}
                }
            ],
            containers: [
                {
                    image: "templates:latest",
                    imagePullPolicy: "IfNotPresent",
                    name: `sandbox-container`,
                    ports: [{ containerPort: 5173, name: "http" }],
                    resources: {
                        requests: {memory: "500Mi",cpu: "250m"},
                        limits: {memory: "1Gi",cpu: "500m"}
                    },
                    volumeMounts:[{
                        name: 'workspace-volume',
                        mountPath: '/workspace'
                    }]
                },
                
                {
                    image: "agent:latest",
                    imagePullPolicy: "IfNotPresent",
                    name: `agent-container`,
                    ports: [{ containerPort: 3000, name: "http" }],
                    resources: {
                        requests: {memory: "256Mi",cpu: "125m"},
                        limits: {memory: "512Mi",cpu: "250m"}
                    },
                    volumeMounts:[{
                        name: 'workspace-volume',
                        mountPath: '/workspace'
                    }
                ]
                }
            ]

            
        }
    }

    const response = await k8sCoreV1Api.createNamespacedPod({
      namespace: 'default',
      body: podManifest
    });

    return response;

}