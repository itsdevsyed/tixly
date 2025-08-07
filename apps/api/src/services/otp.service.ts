import { prisma } from "@tixly/prisma";
import { FastifyInstance } from "fastify";
import { generateSecureOTP } from "../utils/otp";

const OTP_EXPIRY = 5 * 60;

