#!/bin/bash

source="../translator-backend/springboot/src/main/resources/apis/apis.yaml"
target="src/app/shared/openapi"
[ -f $target ] && rm $target
rm -R $target
openapi-generator-cli generate -i $source -g typescript-angular --type-mappings DateTime=Date --type-mappings date=Date --additional-properties enumPropertyNaming=UPPERCASE -o $target
sed -i 's/ModuleWithProviders {/ModuleWithProviders<ApiModule> {/' $target/api.module.ts
