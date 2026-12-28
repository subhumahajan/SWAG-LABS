pipeline {
    agent any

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
                bat 'npx playwright test tests/swag-labs.spec.js --project=chromium --workers=1'
            }
        }
    }

    post {
        always {
            bat 'npx allure generate allure-results --clean -o allure-report'
            archiveArtifacts artifacts: 'allure-report/**/*, playwright-report/**/*', allowEmptyArchive: true
        }
    }
}
