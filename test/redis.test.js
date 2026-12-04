'use strict'

const NodeTest = require('node:test')

const Seneca = require('seneca')
const Shared = require('@seneca/store-test')

const { before, after, describe } = NodeTest

// Connection settings match docker-compose.yml; override for other setups.
const REDIS_HOST = process.env.SENECA_TEST_REDIS_HOST || '127.0.0.1'
const REDIS_PORT = process.env.SENECA_TEST_REDIS_PORT || '16380'

const si = Seneca({ legacy: false }).test()

si.use('@seneca/entity')
si.use('..', { uri: 'redis://' + REDIS_HOST + ':' + REDIS_PORT })

describe('redis-basic', function () {
  before(() => si.ready())
  after(() => si.close())

  Shared.basictest({
    seneca: si,
    script: NodeTest,
  })
})
