pipeline {
    agent {
        label 'build-agent'
    }
    environment {
        GIT_URL = sh(script: "git config --get remote.origin.url", returnStdout: true).trim()
        IMAGE_VERSION = "1.0.${BUILD_NUMBER}"
        PUSH_PATH = "tiennguyencodeff"
        IMAGE_NAME = "nts_dashboard_fe"
        ENV = "prod"
        DEPLOYMENT_PATH = "k8s/main/deployment.yaml"
        DEPLOYMENT_PATH_1 = "k8s/bhh/deployment.yaml"
        DEPLOYMENT_PATH_2 = "k8s/hh/deployment.yaml"
    }

    stages {
        stage('Build & Push Image') {
            steps {
                withCredentials([usernamePassword(credentialsId: 'Tiennguyencodeff-Docker', passwordVariable: 'DOCKER_PASS', usernameVariable: 'DOCKER_USER')]) {
                    container('kaniko') {
                        
                        sh """
                            mkdir -p /kaniko/.docker
                            AUTH=\$(echo -n "\${DOCKER_USER}:\${DOCKER_PASS}" | base64)
                            echo "{\\\"auths\\\":{\\\"https://index.docker.io/v1/\\\":{\\\"auth\\\":\\\"\${AUTH}\\\"}}}" > /kaniko/.docker/config.json

                            /kaniko/executor \
                                --dockerfile=`pwd`/Dockerfile \
                                --context=`pwd` \
                                --destination=$PUSH_PATH/$IMAGE_NAME:$ENV \
                                --destination=$PUSH_PATH/$IMAGE_NAME:$IMAGE_VERSION \
                                --snapshotMode=redo
                        """
                    }
                }
            }
        }
        stage('Update Manifest') {
            steps {
                container('jnlp') {
                    withCredentials([usernamePassword(credentialsId: 'OD', 
                                                    passwordVariable: 'GIT_PASS', 
                                                    usernameVariable: 'GIT_USER')]) {
                        sh """
                            git config user.email "tienntv.hcm@vnpt.vn"
                            git config user.name "Tien Nguyen"

                            sed -i -E 's|^          image:.*|          image: '"${PUSH_PATH}/${IMAGE_NAME}:${IMAGE_VERSION}"'|' $DEPLOYMENT_PATH
                            sed -i -E 's|^          image:.*|          image: '"${PUSH_PATH}/${IMAGE_NAME}:${IMAGE_VERSION}"'|' $DEPLOYMENT_PATH_1
                            sed -i -E 's|^          image:.*|          image: '"${PUSH_PATH}/${IMAGE_NAME}:${IMAGE_VERSION}"'|' $DEPLOYMENT_PATH_2

                            git add $DEPLOYMENT_PATH
                            git add $DEPLOYMENT_PATH_1
                            git add $DEPLOYMENT_PATH_2
                            git commit -m "Jenkins update image to $IMAGE_VERSION"
                            
                            # Push using credentials
                            git push -f \$(echo \$GIT_URL | sed "s|://|://\$GIT_USER:\$GIT_PASS@|") HEAD:temp
                        """
                    }
                }
            }
        }
    }
}
