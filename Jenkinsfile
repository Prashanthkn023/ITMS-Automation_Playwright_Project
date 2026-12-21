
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

        stage('GitHub Connectivity Test') {
            steps {
                bat '''
                    echo =================================
                    echo GITHUB DNS CHECK
                    echo =================================
                    nslookup github.com

                    echo =================================
                    echo GITHUB NETWORK CHECK
                    echo =================================
                    ping -n 4 github.com

                    echo =================================
                    echo GITHUB REPOSITORY CHECK
                    echo =================================
                    git ls-remote https://github.com/Prashanthkn023/ITMS-Automation_Playwright_Project.git

                    echo =================================
                    echo CONNECTIVITY TEST COMPLETED
                    echo =================================
                '''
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
