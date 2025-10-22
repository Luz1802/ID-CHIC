@echo off
setlocal
set MAVEN_WRAPPER_DISABLE_SELF_UPDATE=true
set SCRIPT_DIR=%~dp0
set MVNW_VERBOSE=false

if "%MVNW_VERBOSE%" == "true" (
  echo [DEBUG] Using Maven Wrapper
)

set WRAPPER_JAR="%SCRIPT_DIR%.mvn\wrapper\maven-wrapper.jar"
set WRAPPER_LAUNCHER=org.apache.maven.wrapper.MavenWrapperMain

if not exist %WRAPPER_JAR% (
  echo The Maven Wrapper JAR could not be found at %WRAPPER_JAR%
  exit /b 1
)

set JAVA_EXE=java
if defined JAVA_HOME set JAVA_EXE=%JAVA_HOME%\bin\java.exe

%JAVA_EXE% -cp %WRAPPER_JAR% %WRAPPER_LAUNCHER% %*
endlocal

