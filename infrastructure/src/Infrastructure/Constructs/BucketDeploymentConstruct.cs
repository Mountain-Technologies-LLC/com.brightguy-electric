using System;
using Amazon.CDK;
using Amazon.CDK.AWS.CloudFront;
using Amazon.CDK.AWS.S3;
using Amazon.CDK.AWS.S3.Deployment;
using Constructs;

namespace Infrastructure.Constructs
{
    internal class BucketDeploymentConstructProps : IStackProps
    {
        public Bucket Bucket;
        public Distribution distribution;
    }

    public class BucketDeploymentConstruct : Construct
    {
        internal BucketDeploymentConstruct(Construct scope, string id, BucketDeploymentConstructProps props = null) : base(scope, id)
        {
            _ = new BucketDeployment(
                this, "s3BucketDeploy",
                new BucketDeploymentProps
                {
                    Sources = [Source.Asset("./dist/browser")],
                    DestinationBucket = props.Bucket,
                    Distribution = props.distribution,
                    DistributionPaths = ["/*"],
                    // The site is about 1 GB: give the copy Lambda room to unpack it.
                    MemoryLimit = 2048,
                    EphemeralStorageSize = Size.Gibibytes(5),
                    // Never delete files that are in the bucket but not in this build.
                    Prune = false,
                });

            // Output the website URL
            var bucketUrl = props.Bucket.BucketWebsiteUrl;
            Console.WriteLine($"Bucket URL: {bucketUrl}");
        }
    }
}
