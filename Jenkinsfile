
pipeline {
    agent any

    options {
        timestamps()
        disableConcurrentBuilds()
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                bat 'npm ci'
            }
        }

        stage('Run ITMS Playwright Tests') {
            steps {
                bat 'npx playwright test'
            }
        }
    }

    post {
        always {
            allure([
                results: [[path: 'allure-results']],
                reportBuildPolicy: 'ALWAYS'
            ])
        }

        success {
            echo 'ITMS Playwright tests completed successfully.'
        }

        failure {
            echo 'ITMS Playwright execution failed. Check Console Output and Allure Report.'
        }

        cleanup {
            archiveArtifacts artifacts: 'allure-results/**',
                             allowEmptyArchive: true
        }
    }
}
