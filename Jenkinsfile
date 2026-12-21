pipeline {
    agent any

    options {
        timestamps()
        disableConcurrentBuilds()
        skipDefaultCheckout(true)
    }

    environment {
        ITMS_BASE_URL = 'https://itms.gctp.in'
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

                    if errorlevel 1 exit /b 1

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

        stage('Install Playwright Browsers') {
            steps {
                bat 'npx playwright install chromium firefox webkit'
            }
        }

        stage('Run ITMS Playwright Tests') {
            steps {
                withCredentials([
                    usernamePassword(
                        credentialsId: 'ITMS_LOGIN',
                        usernameVariable: 'ITMS_USERNAME',
                        passwordVariable: 'ITMS_PASSWORD'
                    )
                ]) {
                    bat 'npx playwright test --project=chromium --workers=1'
                }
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
            archiveArtifacts(
                artifacts: 'allure-results/**',
                allowEmptyArchive: true
            )
        }
    }
}