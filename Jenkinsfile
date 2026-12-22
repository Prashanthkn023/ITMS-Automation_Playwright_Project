pipeline {
    agent any

    options {
        timestamps()
        disableConcurrentBuilds()
        skipDefaultCheckout(true)
        timeout(time: 60, unit: 'MINUTES')
    }

    environment {
        ITMS_BASE_URL = 'https://itms.gctp.in'
    }

    stages {

        stage('Checkout') {
            steps {
                catchError(buildResult: 'FAILURE', stageResult: 'FAILURE') {
                    checkout scm
                }
            }
        }

        stage('Clean Old Results') {
            steps {
                catchError(buildResult: 'FAILURE', stageResult: 'FAILURE') {
                    bat '''
                        if exist automation-results.json del /q automation-results.json
                        if exist ITMS_Automation_Report.xlsx del /q ITMS_Automation_Report.xlsx
                        if exist allure-results rmdir /s /q allure-results
                        if exist test-results rmdir /s /q test-results
                    '''
                }
            }
        }

        stage('GitHub Connectivity Test') {
            steps {
                catchError(buildResult: 'FAILURE', stageResult: 'FAILURE') {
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
        }

        stage('Install Dependencies') {
            steps {
                catchError(buildResult: 'FAILURE', stageResult: 'FAILURE') {
                    bat 'npm ci'
                }
            }
        }

        stage('Install Playwright Browsers') {
            steps {
                catchError(buildResult: 'FAILURE', stageResult: 'FAILURE') {
                    bat 'npx playwright install chromium'
                }
            }
        }

        stage('Run ITMS Playwright Tests') {
            steps {
                catchError(buildResult: 'FAILURE', stageResult: 'FAILURE') {
                    withCredentials([
                        usernamePassword(
                            credentialsId: 'ITMS_LOGIN',
                            usernameVariable: 'ITMS_USERNAME',
                            passwordVariable: 'ITMS_PASSWORD'
                        )
                    ]) {
                        bat 'npx playwright test --project=chromium-login --workers=5 --grep "@negative|@reliability|@security|@edge|@active"'
                    }
                }
            }
        }

        stage('Archive Build Artifacts') {
            steps {
                catchError(buildResult: 'FAILURE', stageResult: 'FAILURE') {
                    archiveArtifacts(
                        artifacts: 'test-results/**, allure-results/**, ITMS_Automation_Report.xlsx, automation-results.json',
                        allowEmptyArchive: true
                    )
                }
            }
        }
    }

    post {
        always {
            script {
                echo 'POST-1: post script started'

                def totalTests = 0
                def passedTests = 0
                def failedTests = 0
                def skippedTests = 0
                def notExecutedTests = 0
                def totalDurationMs = 0
                def failedTestDetails = []
                def jsonParseStatus = "Loaded successfully"

                def escapeHtml = { text ->
                    if (!text) return ''
                    return text.toString()
                        .replace('&', '&amp;')
                        .replace('<', '&lt;')
                        .replace('>', '&gt;')
                        .replace('"', '&quot;')
                        .replace("'", '&#39;')
                }

                if (fileExists('automation-results.json')) {
                    try {
                        def json = readJSON file: 'automation-results.json'

                        def parseSuite
                        parseSuite = { suite ->
                            if (suite.specs) {
                                suite.specs.each { spec ->
                                    spec.tests?.each { test ->
                                        totalTests++

                                        if (test.results && test.results.size() > 0) {
                                            def finalRes = test.results[test.results.size() - 1]
                                            def status = finalRes.status

                                            totalDurationMs += (finalRes.duration ?: 0)

                                            def specTitleEscaped = escapeHtml(spec.title)

                                            if (status == 'passed') {
                                                passedTests++
                                            } else if (status == 'failed' || status == 'timedOut') {
                                                failedTests++

                                                def rawError = finalRes.error?.message ?: finalRes.error ?: 'Unknown error'
                                                def errorMsgEscaped = escapeHtml(rawError)

                                                failedTestDetails.add(
                                                    "• <b>${specTitleEscaped}</b>: ${errorMsgEscaped}"
                                                )
                                            } else if (status == 'skipped') {
                                                skippedTests++
                                            } else {
                                                notExecutedTests++
                                            }
                                        } else {
                                            notExecutedTests++
                                        }
                                    }
                                }
                            }

                            suite.suites?.each { parseSuite(it) }
                        }

                        if (json.suites) {
                            json.suites.each { parseSuite(it) }
                        } else {
                            jsonParseStatus = "Warning: automation-results.json has no suites structure."
                        }

                    } catch (e) {
                        jsonParseStatus = "Error parsing automation-results.json: ${e.message}"
                        echo jsonParseStatus
                    }

                } else {
                    jsonParseStatus = "Warning: automation-results.json not found. Tests may not have executed or completed."
                }

                def executedDenominator = passedTests + failedTests

                def passPercentage = (executedDenominator > 0)
                    ? String.format("%.2f%%", (passedTests / executedDenominator) * 100)
                    : "N/A"

                def durationSec = String.format(
                    "%.2fs (Final Attempt Duration)",
                    totalDurationMs / 1000.0
                )

                def failedTestsHtml = ""

                if (jsonParseStatus != "Loaded successfully" && totalTests == 0) {
                    failedTestsHtml = "<span style='color: #C00000;'>${escapeHtml(jsonParseStatus)}</span>"
                } else if (failedTestDetails) {
                    failedTestsHtml = failedTestDetails.join('<br/>')
                } else {
                    failedTestsHtml = "No failed test cases."
                }

                def statusColor = (currentBuild.currentResult == 'SUCCESS')
                    ? '#00B050'
                    : '#C00000'

                def excelAttachment = fileExists('ITMS_Automation_Report.xlsx')
                    ? 'ITMS_Automation_Report.xlsx'
                    : ''

                echo "POST-2: sending email, total tests = ${totalTests}"

                emailext(
                    from: 'prashanthnagarajkn@gmail.com',
                    to: 'prashanthnagarajkn@outlook.com',
                    subject: "ITMS AUTOMATION – TEST REPORT ${env.BUILD_NUMBER}",
                    mimeType: 'text/html',
                    attachmentsPattern: excelAttachment,

                    body: """
                        <div style="font-family: Arial, sans-serif; font-size: 14px; color: #333333; line-height: 1.5; padding: 15px; border: 1px solid #d9d9d9; border-radius: 5px; background-color: #f9f9f9;">

                            <h2 style="color: #1F4E78; margin-top: 0;">
                                ITMS Automation Daily Test Report
                            </h2>

                            <hr style="border: 0; border-top: 1px solid #d9d9d9; margin: 10px 0;"/>

                            <p>
                                <b>Build:</b> #${env.BUILD_NUMBER}<br/>
                                <b>Status:</b>
                                <span style="color: ${statusColor}; font-weight: bold;">
                                    ${currentBuild.currentResult}
                                </span><br/>
                                <b>Date & Time:</b> ${new Date().format('yyyy-MM-dd HH:mm:ss')}<br/>
                                <b>JSON Report Status:</b> ${escapeHtml(jsonParseStatus)}
                            </p>

                            <h3 style="color: #1F4E78; border-bottom: 2px solid #1F4E78; padding-bottom: 4px; margin-top: 20px;">
                                Test Summary
                            </h3>

                            <table style="width: 100%; border-collapse: collapse; margin-top: 10px; background-color: #ffffff;">
                                <tr style="background-color: #f2f2f2; border-bottom: 1px solid #dddddd;">
                                    <th style="padding: 8px; text-align: left; border: 1px solid #dddddd;">Metric</th>
                                    <th style="padding: 8px; text-align: left; border: 1px solid #dddddd;">Value</th>
                                </tr>

                                <tr>
                                    <td style="padding: 8px; border: 1px solid #dddddd;">Total Tests</td>
                                    <td style="padding: 8px; border: 1px solid #dddddd; font-weight: bold;">${totalTests}</td>
                                </tr>

                                <tr>
                                    <td style="padding: 8px; border: 1px solid #dddddd;">Passed</td>
                                    <td style="padding: 8px; border: 1px solid #dddddd; color: #00B050; font-weight: bold;">${passedTests}</td>
                                </tr>

                                <tr>
                                    <td style="padding: 8px; border: 1px solid #dddddd;">Failed</td>
                                    <td style="padding: 8px; border: 1px solid #dddddd; color: #C00000; font-weight: bold;">${failedTests}</td>
                                </tr>

                                <tr>
                                    <td style="padding: 8px; border: 1px solid #dddddd;">Skipped</td>
                                    <td style="padding: 8px; border: 1px solid #dddddd; color: #ED7D31; font-weight: bold;">${skippedTests}</td>
                                </tr>

                                <tr>
                                    <td style="padding: 8px; border: 1px solid #dddddd;">Not Executed</td>
                                    <td style="padding: 8px; border: 1px solid #dddddd; color: #595959; font-weight: bold;">${notExecutedTests}</td>
                                </tr>

                                <tr>
                                    <td style="padding: 8px; border: 1px solid #dddddd;">Pass Percentage</td>
                                    <td style="padding: 8px; border: 1px solid #dddddd; font-weight: bold;">${passPercentage}</td>
                                </tr>

                                <tr>
                                    <td style="padding: 8px; border: 1px solid #dddddd;">Execution Duration</td>
                                    <td style="padding: 8px; border: 1px solid #dddddd;">${durationSec}</td>
                                </tr>
                            </table>

                            <h3 style="color: #1F4E78; border-bottom: 2px solid #1F4E78; padding-bottom: 4px; margin-top: 20px;">
                                Failed Tests
                            </h3>

                            <div style="background-color: #ffffff; padding: 10px; border: 1px solid #dddddd; border-radius: 4px; color: #C00000;">
                                ${failedTestsHtml}
                            </div>

                            <h3 style="color: #1F4E78; border-bottom: 2px solid #1F4E78; padding-bottom: 4px; margin-top: 20px;">
                                Excel Automation Report
                            </h3>

                            <p>
                                ITMS_Automation_Report.xlsx
                                ${excelAttachment ? '(attached)' : '(not available for attachment)'}
                            </p>

                            <h3 style="color: #1F4E78; border-bottom: 2px solid #1F4E78; padding-bottom: 4px; margin-top: 20px;">
                                Jenkins Build
                            </h3>

                            <p>
                                <a href="${env.BUILD_URL}" style="color: #1F4E78; text-decoration: none;">
                                    ${env.BUILD_URL}
                                </a>
                            </p>

                            <h3 style="color: #1F4E78; border-bottom: 2px solid #1F4E78; padding-bottom: 4px; margin-top: 20px;">
                                Allure Report
                            </h3>

                            <p>
                                <a href="${env.BUILD_URL}allure/" style="color: #1F4E78; text-decoration: none;">
                                    ${env.BUILD_URL}allure/
                                </a>
                            </p>

                            <hr style="border: 0; border-top: 1px solid #d9d9d9; margin: 20px 0 10px 0;"/>

                            <p style="margin: 0; font-size: 13px; color: #555555;">
                                Regards,<br/>
                                <b>ITMS Automation Team</b>
                            </p>

                        </div>
                    """
                )

                echo 'POST-3: emailext step finished'
            }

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
    }
}