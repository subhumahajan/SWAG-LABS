pipeline {
    agent any

    // triggers {
    //     cron('H 2 * * *') // Optional: runs daily around 2:00 AM server time
    // }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                bat 'npm ci'
                bat 'npx playwright install chromium'
            }
        }

        stage('Run Smoke Tests') {
            steps {
                withCredentials([
                    string(credentialsId: 'CRYPTO_SECRET', variable: 'CRYPTO_SECRET'),
                    string(credentialsId: 'CRYPTO_SALT', variable: 'CRYPTO_SALT')
                ]) {
                    bat 'npx playwright test tests/swag-labs.spec.js --project=chromium --workers=1'
                }
            }
        }
    }

    post {
        always {
            allure([
                includeProperties: false,
                jdk: '',
                properties: [],
                reportBuildPolicy: 'ALWAYS',
                results: [[path: 'allure-results']]
            ])
            archiveArtifacts artifacts: 'playwright-report/**/*', allowEmptyArchive: true
        }
    }
}