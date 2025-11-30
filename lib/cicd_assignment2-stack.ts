import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';

// Services
import * as s3 from 'aws-cdk-lib/aws-s3';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import * as dynamodb from 'aws-cdk-lib/aws-dynamodb';

export class CicdAssignment2Stack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // 1) S3 Bucket (Free-tier friendly)
    const bucket = new s3.Bucket(this, 'Bucket9027671', {
      versioned: true,
      removalPolicy: cdk.RemovalPolicy.DESTROY, // ok for dev/assignment
      autoDeleteObjects: true,
    });

    // 2) DynamoDB Table
    const table = new dynamodb.Table(this, 'Table9027671', {
      partitionKey: { name: 'id', type: dynamodb.AttributeType.STRING },
      tableName: 'Table9027671',
      billingMode: dynamodb.BillingMode.PAY_PER_REQUEST, // good for free tier
      removalPolicy: cdk.RemovalPolicy.DESTROY,
    });

    // 3) Lambda Function
    const myLambda = new lambda.Function(this, 'Lambda9027671', {
      runtime: lambda.Runtime.NODEJS_18_X,
      handler: 'index.handler',
      functionName: 'Lambda9027671',
      code: lambda.Code.fromInline(`
        exports.handler = async (event) => {
          console.log("Lambda 9027671 invoked with event:", JSON.stringify(event));
          return {
            statusCode: 200,
            body: JSON.stringify({
              message: "Hello from Lambda 9027671 - updated via pipeline!",
              
            }),
          };
        };
      `),
      environment: {
        BUCKET_NAME: bucket.bucketName,
        TABLE_NAME: table.tableName,
      },
    });

    // Permissions: allow Lambda to access bucket & table
    bucket.grantReadWrite(myLambda);
    table.grantReadWriteData(myLambda);
  }
}
