pipeline {
    agent any
    environment {
        IMAGE_VERSION = "1.0.${BUILD_NUMBER}"
        PUSH_PATH = "tiennguyencodeff"
        IMAGE_NAME = "nts_dashboard_fe"
        ENV = "latest"
        // Tên đơn vị - có thể đổi theo môi trường hoặc dùng Jenkins parameter
        VITE_TEN_DON_VI = "Phường ABC"
        // VITE_TEN_DON_VI = "Phường Bình Hưng Hòa"
    }

    stages {
        stage('Build & Push Image') {
            steps {
                withCredentials([string(credentialsId: 'Tiennguyencodeff-Docker', variable: 'DOCKER_PASS')]) {
                sh '''
                    echo "$DOCKER_PASS" | docker login -u "$PUSH_PATH" --password-stdin
                '''
                }
                sh  """
                    # Build Image (truyền env từ Jenkins vào build)
                    docker build --rm \
                            --build-arg VITE_TEN_DON_VI="${env.VITE_TEN_DON_VI}" \
                            -f "`pwd`/Dockerfile" \
                            -t $PUSH_PATH/$IMAGE_NAME:$ENV "`pwd`"

                    docker tag $PUSH_PATH/$IMAGE_NAME:$ENV $PUSH_PATH/$IMAGE_NAME:$IMAGE_VERSION

                    docker push $PUSH_PATH/$IMAGE_NAME:$IMAGE_VERSION
                    docker push $PUSH_PATH/$IMAGE_NAME:$ENV
                """
            }
        }
        stage('Clean Up Image') {
            steps {
                script {
                    try {
                        sh """
                            docker rmi $PUSH_PATH/$IMAGE_NAME:$ENV
                            docker rmi $PUSH_PATH/$IMAGE_NAME:$IMAGE_VERSION
                            docker rmi $IMAGE_NAME:$IMAGE_VERSION
                        """
                    } catch (Exception e) {
                        echo 'Fail to clean up: ' + e
                    }
                }
            }
        }
    }
}
