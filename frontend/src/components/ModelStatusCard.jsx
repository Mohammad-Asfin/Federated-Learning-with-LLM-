const ModelStatusCard = ({ model }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <h3 className="text-xl font-semibold mb-4">Global Model Status</h3>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <div>
          <p className="text-sm text-gray-600">Version</p>
          <p className="font-semibold text-lg">{model.version || 'N/A'}</p>
        </div>
        <div>
          <p className="text-sm text-gray-600">Accuracy</p>
          <p className="font-semibold text-lg text-primary">
            {model.accuracy ? `${(model.accuracy * 100).toFixed(2)}%` : 'N/A'}
          </p>
        </div>
        <div>
          <p className="text-sm text-gray-600">Last Updated</p>
          <p className="font-semibold text-lg">
            {model.updatedAt ? new Date(model.updatedAt).toLocaleDateString() : 'N/A'}
          </p>
        </div>
      </div>
      {model.metadata && (
        <div className="mt-4 p-4 bg-gray-50 rounded">
          <p className="text-sm font-semibold mb-2">Metadata:</p>
          <pre className="text-xs text-gray-600 overflow-x-auto">
            {JSON.stringify(model.metadata, null, 2)}
          </pre>
        </div>
      )}
    </div>
  )
}

export default ModelStatusCard

