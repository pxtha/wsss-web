PROJECT_NAME=wsss
BUILD_VERSION=$(shell cat VERSION)
DOCKER_IMAGE=$(PROJECT_NAME):$(BUILD_VERSION)

web_build:
	docker build -t $(DOCKER_IMAGE) .;
	BUILD_VERSION=$(BUILD_VERSION) docker-compose up -d
